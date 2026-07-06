import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getAddress,
  isAllowed,
  requestAccess,
} from "@stellar/freighter-api";

interface WalletContextValue {
  publicKey: string | null;
  connecting: boolean;
  error: string | null;
  connect: () => Promise<string | null>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const allowed = await isAllowed();
        if (!allowed?.isAllowed) return;
        const res = await getAddress();
        if (res.address) setPublicKey(res.address);
      } catch {
        /* Freighter not installed */
      }
    })();
  }, []);

  const connect = useCallback(async () => {
    setConnecting(true);
    setError(null);
    try {
      const res = await requestAccess();
      if (res.error) throw new Error(String(res.error));
      setPublicKey(res.address);
      return res.address;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to connect wallet";
      setError(msg);
      return null;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setPublicKey(null);
  }, []);

  return (
    <WalletContext.Provider
      value={{ publicKey, connecting, error, connect, disconnect }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
}

export function shortenKey(key: string, visible = 4): string {
  if (key.length <= visible * 2 + 1) return key;
  return `${key.slice(0, visible)}…${key.slice(-visible)}`;
}
