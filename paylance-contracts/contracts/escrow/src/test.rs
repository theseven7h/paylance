#![cfg(test)]

use super::*;
use soroban_sdk::{
    testutils::Address as _,
    token::{StellarAssetClient, TokenClient},
    Address, Env,
};

fn create_token<'a>(env: &Env, admin: &Address) -> (Address, TokenClient<'a>, StellarAssetClient<'a>) {
    let contract = env.register_stellar_asset_contract_v2(admin.clone());
    let address = contract.address();
    (
        address.clone(),
        TokenClient::new(env, &address),
        StellarAssetClient::new(env, &address),
    )
}

struct Setup<'a> {
    env: Env,
    client: Address,
    freelancer: Address,
    token: TokenClient<'a>,
    escrow: EscrowContractClient<'a>,
    amount: i128,
}

fn setup<'a>() -> Setup<'a> {
    let env = Env::default();
    env.mock_all_auths();

    let admin = Address::generate(&env);
    let client = Address::generate(&env);
    let freelancer = Address::generate(&env);
    let (token_address, token, token_admin) = create_token(&env, &admin);

    let amount: i128 = 1_000;
    token_admin.mint(&client, &amount);

    let escrow_id = env.register(EscrowContract, ());
    let escrow = EscrowContractClient::new(&env, &escrow_id);
    escrow.initialize(&client, &freelancer, &token_address, &amount);

    Setup {
        env,
        client,
        freelancer,
        token,
        escrow,
        amount,
    }
}

#[test]
fn fund_then_release_pays_freelancer() {
    let s = setup();
    s.escrow.fund();
    assert_eq!(s.token.balance(&s.client), 0);
    assert_eq!(s.token.balance(&s.escrow.address), s.amount);

    s.escrow.release();
    assert_eq!(s.token.balance(&s.freelancer), s.amount);
    assert_eq!(s.token.balance(&s.escrow.address), 0);
    assert_eq!(s.escrow.get_state().status, Status::Released);
}

#[test]
fn fund_then_refund_returns_to_client() {
    let s = setup();
    s.escrow.fund();
    s.escrow.refund();
    assert_eq!(s.token.balance(&s.client), s.amount);
    assert_eq!(s.escrow.get_state().status, Status::Refunded);
}

#[test]
fn release_before_fund_fails() {
    let s = setup();
    let err = s.escrow.try_release();
    assert_eq!(err, Err(Ok(Error::NotFunded)));
}

#[test]
fn double_fund_fails() {
    let s = setup();
    s.escrow.fund();
    let err = s.escrow.try_fund();
    assert_eq!(err, Err(Ok(Error::AlreadyFunded)));
}

#[test]
fn cannot_initialize_twice() {
    let s = setup();
    let err = s.escrow.try_initialize(&s.client, &s.freelancer, &s.token.address, &s.amount);
    assert_eq!(err, Err(Ok(Error::AlreadyInitialized)));
}
