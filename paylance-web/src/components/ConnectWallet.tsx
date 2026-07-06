import { useWallet, shortenKey } from "../context/WalletContext.js";

export function ConnectWallet() {
  const { publicKey, connecting, connect, disconnect } = useWallet();

  if (publicKey) {
    return (
      <button
        type="button"
        className="btn"
        onClick={disconnect}
        title={publicKey}
      >
        {shortenKey(publicKey, 6)}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="btn btn--primary"
      disabled={connecting}
      onClick={() => void connect()}
    >
      {connecting ? "Connecting…" : "Connect Freighter"}
    </button>
  );
}
