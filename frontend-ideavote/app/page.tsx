"use client";
import Link from "next/link";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

export default function Page() {
  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "var(--spacing-2xl)" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "var(--spacing-md)" }}>
          💡 <span style={{ color: "var(--color-secondary)" }}>Idea</span>Vote
        </h1>
        <p style={{ fontSize: "1.25rem", color: "var(--color-text-muted)", maxWidth: 600, margin: "0 auto var(--spacing-xl)" }}>
          Submit your creative ideas, vote with encrypted privacy, and compete on the weekly leaderboard
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-md)", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/submit">
            <Button variant="primary" size="lg">Submit Idea</Button>
          </Link>
          <Link href="/rankings">
            <Button variant="outline" size="lg">View Rankings</Button>
          </Link>
          <Link href="/explore">
            <Button variant="outline" size="lg">Explore</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--spacing-lg)" }}>
        <Card>
          <div style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-sm)" }}>🔒</div>
          <h3 style={{ color: "var(--color-secondary)" }}>Encrypted Voting</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            Vote privately using FHE encryption. Your votes are secure and verifiable on-chain.
          </p>
        </Card>
        <Card>
          <div style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-sm)" }}>🏆</div>
          <h3 style={{ color: "var(--color-secondary)" }}>Weekly Rankings</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            Compete for the top spots. Epoch-based snapshots ensure fair competition.
          </p>
        </Card>
        <Card>
          <div style={{ fontSize: "2.5rem", marginBottom: "var(--spacing-sm)" }}>⚡</div>
          <h3 style={{ color: "var(--color-secondary)" }}>Decentralized</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            No backend, no censorship. All data lives on-chain with IPFS metadata.
          </p>
        </Card>
      </section>
    </main>
  );
}
