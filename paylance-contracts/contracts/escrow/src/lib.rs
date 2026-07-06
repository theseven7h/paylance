#![no_std]

//! Paylance escrow.
//!
//! A single invoice's funds live in one instance of this contract:
//! the client funds it with a SEP-41 token (e.g. USDC via the Stellar Asset
//! Contract), and the client releases the funds to the freelancer once the
//! work is accepted — or refunds themselves if it is not.
//!
//! The flow is intentionally minimal for v0.1. Multi-milestone release and a
//! dispute/arbitration path are the primary contributor tracks (see ROADMAP).

use soroban_sdk::{contract, contracterror, contractimpl, contracttype, token, Address, Env};

#[contracttype]
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Status {
    /// Created but not yet funded by the client.
    Pending = 0,
    /// Funded and held in escrow.
    Funded = 1,
    /// Released to the freelancer.
    Released = 2,
    /// Refunded to the client.
    Refunded = 3,
}

#[contracttype]
#[derive(Clone)]
pub struct Escrow {
    pub client: Address,
    pub freelancer: Address,
    pub token: Address,
    pub amount: i128,
    pub status: Status,
}

#[contracttype]
enum DataKey {
    Escrow,
}

#[contracterror]
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Error {
    AlreadyInitialized = 1,
    NotInitialized = 2,
    InvalidAmount = 3,
    NotFunded = 4,
    AlreadyFunded = 5,
    AlreadySettled = 6,
}

#[contract]
pub struct EscrowContract;

#[contractimpl]
impl EscrowContract {
    /// Configure the escrow for a single invoice. Callable once.
    pub fn initialize(
        env: Env,
        client: Address,
        freelancer: Address,
        token: Address,
        amount: i128,
    ) -> Result<(), Error> {
        if env.storage().instance().has(&DataKey::Escrow) {
            return Err(Error::AlreadyInitialized);
        }
        if amount <= 0 {
            return Err(Error::InvalidAmount);
        }
        let escrow = Escrow {
            client,
            freelancer,
            token,
            amount,
            status: Status::Pending,
        };
        env.storage().instance().set(&DataKey::Escrow, &escrow);
        Ok(())
    }

    /// Client deposits `amount` of the token into escrow. Requires the
    /// client's authorization.
    pub fn fund(env: Env) -> Result<(), Error> {
        let mut escrow = Self::load(&env)?;
        if escrow.status != Status::Pending {
            return Err(Error::AlreadyFunded);
        }
        escrow.client.require_auth();

        let token_client = token::Client::new(&env, &escrow.token);
        token_client.transfer(
            &escrow.client,
            &env.current_contract_address(),
            &escrow.amount,
        );

        escrow.status = Status::Funded;
        Self::save(&env, &escrow);
        Ok(())
    }

    /// Client accepts the work and releases the funds to the freelancer.
    pub fn release(env: Env) -> Result<(), Error> {
        let mut escrow = Self::load(&env)?;
        match escrow.status {
            Status::Funded => {}
            Status::Pending => return Err(Error::NotFunded),
            _ => return Err(Error::AlreadySettled),
        }
        escrow.client.require_auth();

        let token_client = token::Client::new(&env, &escrow.token);
        token_client.transfer(
            &env.current_contract_address(),
            &escrow.freelancer,
            &escrow.amount,
        );

        escrow.status = Status::Released;
        Self::save(&env, &escrow);
        Ok(())
    }

    /// Client reclaims the funds before release (e.g. work not delivered).
    pub fn refund(env: Env) -> Result<(), Error> {
        let mut escrow = Self::load(&env)?;
        match escrow.status {
            Status::Funded => {}
            Status::Pending => return Err(Error::NotFunded),
            _ => return Err(Error::AlreadySettled),
        }
        escrow.client.require_auth();

        let token_client = token::Client::new(&env, &escrow.token);
        token_client.transfer(
            &env.current_contract_address(),
            &escrow.client,
            &escrow.amount,
        );

        escrow.status = Status::Refunded;
        Self::save(&env, &escrow);
        Ok(())
    }

    /// Read the current escrow state.
    pub fn get_state(env: Env) -> Result<Escrow, Error> {
        Self::load(&env)
    }

    fn load(env: &Env) -> Result<Escrow, Error> {
        env.storage()
            .instance()
            .get(&DataKey::Escrow)
            .ok_or(Error::NotInitialized)
    }

    fn save(env: &Env, escrow: &Escrow) {
        env.storage().instance().set(&DataKey::Escrow, escrow);
    }
}

mod test;
