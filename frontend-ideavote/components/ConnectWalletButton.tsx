"use client";
import { useEffect, useState } from "react";

function truncate(addr: string) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

export const ConnectWalletButton = () => {
  const [address, setAddress] = useState<string | undefined>(undefined);
  const [connecting, setConnecting] = useState<boolean>(false);

  useEffect(() => {
    const eth = (window as any).ethereum;
    if (!eth) return;
    eth.request({ method: "eth_accounts" }).then((accs: string[]) => {
      if (accs && accs.length > 0) setAddress(accs[0]);
    });
    const onAccountsChanged = (accs: string[]) => {
      setAddress(accs && accs.length > 0 ? accs[0] : undefined);
    };
    eth.on?.("accountsChanged", onAccountsChanged);
    return () => {
      try { eth.removeListener?.("accountsChanged", onAccountsChanged); } catch {}
    };
  }, []);

  const connect = async () => {
    const eth = (window as any).ethereum;
    if (!eth) {
      window.open("https://metamask.io/", "_blank");
      return;
    }
    try {
      setConnecting(true);
      const accs = await eth.request({ method: "eth_requestAccounts" });
      if (accs && accs.length > 0) setAddress(accs[0]);
    } finally {
      setConnecting(false);
    }
  };

  const style: React.CSSProperties = {
    padding: "0.5rem 1rem",
    borderRadius: "9999px",
    border: "1px solid var(--color-border)",
    background: address ? "rgba(255,221,87,0.12)" : "var(--color-card)",
    color: "var(--color-text)",
    fontWeight: 600,
    cursor: "pointer",
  };

  return (
    <button onClick={connect} disabled={connecting} style={style}>
      {address ? truncate(address) : connecting ? "Connecting..." : "Connect Wallet"}
    </button>
  );
};



