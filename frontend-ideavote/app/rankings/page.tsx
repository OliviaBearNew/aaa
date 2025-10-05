"use client";
import { useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import Link from "next/link";
import { IdeaVoteRegistryABI } from "@/abi/IdeaVoteRegistryABI";
import { IdeaVoteRegistryAddresses } from "@/abi/IdeaVoteRegistryAddresses";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";

export default function RankingsPage() {
  const [provider, setProvider] = useState<any>();
  const [chainId, setChainId] = useState<number>();
  const [epochId, setEpochId] = useState<number>(1);
  const [items, setItems] = useState<number[]>([]);
  const [latest, setLatest] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      const p = (window as any).ethereum;
      setProvider(p);
      p.request({ method: "eth_chainId" }).then((hex: string) => setChainId(parseInt(hex, 16)));
    }
  }, []);

  const contractInfo = useMemo(() => {
    if (!chainId) return {} as any;
    const entry = (IdeaVoteRegistryAddresses as any)[chainId.toString()];
    if (!entry || entry.address === ethers.ZeroAddress) return {} as any;
    return { address: entry.address as `0x${string}`, abi: IdeaVoteRegistryABI.abi };
  }, [chainId]);

  const refresh = async () => {
    try {
      if (!provider || !contractInfo.address) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, await rp.getSigner());
      const arr: bigint[] = await c.getTopIdeas(BigInt(epochId));
      setItems(arr.map((b) => Number(b)));
      setMessage(arr.length === 0 ? "No ideas in this epoch yet." : "");

      // also load latest ideas list (0..nextIdeaId-1)
      const nextId: bigint = await c.nextIdeaId();
      const ids: number[] = [];
      for (let i = 0; i < Number(nextId); i++) ids.push(i);
      setLatest(ids.reverse().slice(0, 20));
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  const endEpoch = async () => {
    try {
      if (!provider || !contractInfo.address) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, s);
      const tx = await c.endEpoch(items.map((v) => BigInt(v)));
      setMessage(`⏳ Closing epoch: ${tx.hash}`);
      const r = await tx.wait();
      setMessage(`✅ Epoch closed! Status: ${r?.status}`);
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h2 style={{ marginBottom: "var(--spacing-sm)" }}>📊 Rankings</h2>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--spacing-xl)" }}>
          View epoch snapshots and trigger the next epoch close. Top ideas win the spotlight.
        </p>

        <Card>
          <div style={{ display: "grid", gap: "var(--spacing-lg)" }}>
            <div style={{ display: "flex", gap: "var(--spacing-md)", alignItems: "center", flexWrap: "wrap" }}>
              <label style={{ fontWeight: 500, minWidth: 80 }}>Epoch ID:</label>
              <Input
                type="number"
                value={String(epochId)}
                onChange={(v) => setEpochId(parseInt(v || "1", 10))}
                fullWidth={false}
              />
              <Button onClick={refresh} disabled={!contractInfo.address || loading}>
                {loading ? "Loading..." : "Refresh"}
              </Button>
              <Button onClick={endEpoch} disabled={!contractInfo.address || loading} variant="secondary">
                End Current Epoch
              </Button>
            </div>

            {message && (
              <div
                style={{
                  padding: "var(--spacing-md)",
                  background: message.includes("❌") ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
                  border: `1px solid ${message.includes("❌") ? "var(--color-error)" : "var(--color-success)"}`,
                  borderRadius: "var(--radius)",
                }}
              >
                {message}
              </div>
            )}

            <div>
              <h3 style={{ marginBottom: "var(--spacing-md)" }}>Top Ideas (Epoch {epochId})</h3>
              {items.length === 0 ? (
                <p style={{ color: "var(--color-text-muted)", textAlign: "center", padding: "var(--spacing-xl)" }}>
                  No ideas in this epoch snapshot.
                </p>
              ) : (
                <div style={{ display: "grid", gap: "var(--spacing-md)" }}>
                  {items.map((id, idx) => (
                    <Card key={id} hover>
                      <Link href={`/idea/${id}`} style={{ display: "block" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
                          <div
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: 700,
                              color: "var(--color-secondary)",
                              minWidth: 40,
                            }}
                          >
                            #{idx + 1}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600 }}>Idea #{id}</div>
                            <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
                              Click to view details & vote
                            </div>
                          </div>
                          <div style={{ color: "var(--color-secondary)" }}>→</div>
                        </div>
                      </Link>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        <div style={{ height: 24 }} />
        <Card>
          <h3 style={{ marginBottom: "var(--spacing-md)" }}>Latest Ideas</h3>
          {latest.length === 0 ? (
            <p style={{ color: "var(--color-text-muted)" }}>No submissions yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "var(--spacing-md)", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
              {latest.map((id) => (
                <Card key={`latest-${id}`} hover>
                  <Link href={`/idea/${id}`} style={{ display: "block" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>Idea #{id}</div>
                        <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>Go to details & vote</div>
                      </div>
                      <div style={{ color: "var(--color-secondary)" }}>→</div>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}
