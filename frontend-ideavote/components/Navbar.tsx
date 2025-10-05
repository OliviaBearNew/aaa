"use client";
import Link from "next/link";
import { ConnectWalletButton } from "./ConnectWalletButton";

export const Navbar = () => {
  return (
    <nav
      style={{
        borderBottom: "1px solid var(--color-border)",
        background: "rgba(26, 26, 26, 0.8)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "var(--spacing-lg)",
        }}
      >
        <Link href="/" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text)" }}>
          💡 <span style={{ color: "var(--color-secondary)" }}>Idea</span>Vote
        </Link>
        <div style={{ display: "flex", gap: "var(--spacing-lg)", alignItems: "center" }}>
          <Link href="/submit" style={{ fontWeight: 500 }}>
            Submit Idea
          </Link>
          <Link href="/rankings" style={{ fontWeight: 500 }}>
            Rankings
          </Link>
          <ConnectWalletButton />
        </div>
      </div>
    </nav>
  );
};

