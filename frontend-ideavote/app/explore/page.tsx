"use client";
import Link from "next/link";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

export default function ExplorePage() {
  // For MVP, guide users to Rankings or Submit; could list recent ideas later
  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      <section style={{ textAlign: "center", marginBottom: "var(--spacing-2xl)" }}>
        <h2>Explore Ideas</h2>
        <p style={{ color: "var(--color-text-muted)", maxWidth: 640, margin: "0 auto var(--spacing-xl)" }}>
          Discover ideas submitted by the community. Vote to push your favorites to the top.
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-md)", justifyContent: "center" }}>
          <Link href="/rankings"><Button variant="primary">View Rankings</Button></Link>
          <Link href="/submit"><Button variant="outline">Submit Idea</Button></Link>
        </div>
      </section>

      <Card>
        <p style={{ color: "var(--color-text-muted)" }}>
          In a future iteration, this page will feature a live grid of ideas with filters (tags, author, time) and quick voting.
        </p>
      </Card>
    </main>
  );
}



