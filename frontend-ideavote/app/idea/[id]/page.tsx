"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { ethers } from "ethers";
import { useFhevm } from "@/fhevm/useFhevm";
import { IdeaVoteRegistryABI } from "@/abi/IdeaVoteRegistryABI";
import { IdeaVoteRegistryAddresses } from "@/abi/IdeaVoteRegistryAddresses";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { VotesLineChart, VotesBarChart } from "@/components/Charts";
import { fetchVoteSeries } from "@/lib/events";

export default function IdeaDetailPage() {
  const { id } = useParams() as { id: string };
  const ideaId = Number(id);

  const [provider, setProvider] = useState<any>();
  const [chainId, setChainId] = useState<number>();
  const [message, setMessage] = useState("");
  const [idea, setIdea] = useState<any>();
  const [selected, setSelected] = useState<number>(0);
  const [clearVotes, setClearVotes] = useState<string | bigint | undefined>();
  const [loading, setLoading] = useState(false);
  const [decrypted, setDecrypted] = useState<boolean>(false);
  const [decryptedByChoice, setDecryptedByChoice] = useState<(number | bigint)[] | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      const p = (window as any).ethereum;
      setProvider(p);
      p.request({ method: "eth_chainId" }).then((hex: string) => setChainId(parseInt(hex, 16)));
    }
  }, []);

  const { instance } = useFhevm({ provider, chainId, enabled: Boolean(provider) });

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
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, rp);
      const res = await c.getIdea(BigInt(ideaId));
      setIdea({
        author: res[0] as string,
        metadataURI: res[1] as string,
        submitTime: Number(res[2]),
        startTime: Number(res[3]),
        endTime: Number(res[4]),
        options: res[5] as string[],
        publicVotesByChoice: (res[6] as bigint[]).map((b) => Number(b)),
      });
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, [contractInfo.address]);

  const refreshCharts = async () => {
    try {
      if (!provider || !contractInfo.address) return;
      setLoading(true);
      const s = await fetchVoteSeries(provider, contractInfo.address, IdeaVoteRegistryABI.abi, ideaId);
      setSeries(s);
    } finally {
      setLoading(false);
    }
  };

  const [series, setSeries] = useState<{ labels: string[]; cumulative: number[]; perDay: number[] }>();
  useEffect(() => {
    refreshCharts();
  }, [contractInfo.address]);

  const doVote = async () => {
    try {
      if (!provider || !contractInfo.address || !instance) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, s);

      const input = instance.createEncryptedInput(contractInfo.address, await s.getAddress());
      input.add32(1);
      const enc = await input.encrypt();

      const tx = await c.vote(BigInt(ideaId), selected, enc.handles[0], enc.inputProof);
      setMessage(`⏳ Voting: ${tx.hash}`);
      const r = await tx.wait();
      setMessage(`✅ Vote submitted! Status: ${r?.status}`);
      await refresh();
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  const userDecrypt = async () => {
    try {
      if (!instance || !contractInfo.address || !provider) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, s);
      // decrypt all choices to reveal results
      const count = (idea?.options?.length ?? 0);
      const handles: string[] = [];
      for (let i = 0; i < count; i++) {
        const h: string = await c.getEncryptedVotes(BigInt(ideaId), i);
        handles.push(h);
      }

      const req = handles.map((h) => ({ handle: h, contractAddress: contractInfo.address }));

      // Build EIP-712 signature for user decrypt (works on Sepolia; mock will accept too)
      const userAddr = await s.getAddress();
      const { publicKey, privateKey } = instance.generateKeypair();
      const startTs = Math.floor(Date.now() / 1000);
      const durationDays = 365;
      const eip712 = instance.createEIP712(
        publicKey,
        [contractInfo.address],
        startTs,
        durationDays
      );
      const signature = await (s as any).signTypedData(
        eip712.domain,
        { UserDecryptRequestVerification: eip712.types.UserDecryptRequestVerification },
        eip712.message
      );

      const res = await instance.userDecrypt(
        req,
        privateKey,
        publicKey,
        signature,
        [contractInfo.address],
        userAddr,
        startTs,
        durationDays
      );

      const values: (number | bigint)[] = handles.map((h) => res[h]);
      setDecryptedByChoice(values);
      setDecrypted(true);
      // keep single selection value for backward compatibility
      if (selected < values.length) {
        setClearVotes(values[selected]);
      }
      setMessage("🔓 Decrypted results are now visible.");
    } catch (e: any) {
      setMessage(`❌ Decrypt error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ marginBottom: "var(--spacing-sm)" }}>Idea #{ideaId}</h2>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--spacing-xl)" }}>
          View details, vote with encrypted privacy, and optionally decrypt results.
        </p>

        {message && (
          <div
            style={{
              padding: "var(--spacing-md)",
              background: message.includes("❌") ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
              border: `1px solid ${message.includes("❌") ? "var(--color-error)" : "var(--color-success)"}`,
              borderRadius: "var(--radius)",
              marginBottom: "var(--spacing-lg)",
            }}
          >
            {message}
          </div>
        )}

        <div style={{ display: "grid", gap: "var(--spacing-lg)" }}>
          <Card>
            <h3 style={{ color: "var(--color-secondary)", marginBottom: "var(--spacing-md)" }}>📄 Details</h3>
            <div style={{ display: "grid", gap: "var(--spacing-sm)" }}>
              <InfoRow label="Author" value={idea?.author ?? "—"} />
              <InfoRow label="Metadata URI" value={idea?.metadataURI ?? "—"} />
              <InfoRow
                label="Submitted"
                value={idea?.submitTime ? new Date(idea.submitTime * 1000).toLocaleString() : "—"}
              />
              <InfoRow label="Start" value={idea?.startTime ? new Date(idea.startTime * 1000).toLocaleString() : "—"} />
              <InfoRow label="End" value={idea?.endTime ? new Date(idea.endTime * 1000).toLocaleString() : "—"} />
              <div>
                <div style={{ fontWeight: 500, color: "var(--color-text-muted)", marginBottom: 4 }}>Options</div>
                <div style={{ display: "grid", gap: 8 }}>
                  {(idea?.options ?? []).map((opt: string, idx: number) => (
                    <label key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input
                        type="radio"
                        name="choice"
                        checked={selected === idx}
                        onChange={() => setSelected(idx)}
                      />
                      <span style={{ fontWeight: 600 }}>{opt}</span>
                      <span style={{ color: "var(--color-text-muted)" }}>
                        {decrypted && decryptedByChoice ? `(${String(decryptedByChoice[idx] ?? 0)})` : "(🔒)"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <InfoRow
                label="Decrypted Votes"
                value={decrypted && decryptedByChoice ? decryptedByChoice.map((v, i) => `${idea?.options?.[i] ?? i}: ${String(v)}`).join("  •  ") : "Not decrypted"}
              />
            </div>
          </Card>

          <div style={{ display: "grid", gap: "var(--spacing-md)", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
            <Button onClick={refresh} disabled={!contractInfo.address || loading} variant="outline">
              🔄 Refresh
            </Button>
            <Button onClick={doVote} disabled={!contractInfo.address || loading} variant="primary">
              🗳️ Vote (Encrypted)
            </Button>
            <Button onClick={userDecrypt} disabled={!contractInfo.address || loading} variant="secondary">
              🔓 Decrypt Votes
            </Button>
            <Button onClick={refreshCharts} disabled={!contractInfo.address || loading || !decrypted} variant="outline">
              📈 Refresh Charts
            </Button>
          </div>

          <Card>
            <h3 style={{ color: "var(--color-secondary)", marginBottom: "var(--spacing-md)" }}>📈 Analytics</h3>
            {!decrypted ? (
              <p style={{ color: "var(--color-text-muted)" }}>Decrypt to reveal charts.</p>
            ) : series?.labels?.length ? (
              <div style={{ display: "grid", gap: "var(--spacing-lg)" }}>
                <div>
                  <h4 style={{ marginBottom: "var(--spacing-sm)" }}>Cumulative Votes</h4>
                  <VotesLineChart labels={series.labels} values={series.cumulative} />
                </div>
                <div>
                  <h4 style={{ marginBottom: "var(--spacing-sm)" }}>Daily Votes</h4>
                  <VotesBarChart labels={series.labels} values={series.perDay} />
                </div>
              </div>
            ) : (
              <p style={{ color: "var(--color-text-muted)" }}>No votes yet.</p>
            )}
          </Card>
        </div>
      </div>
    </main>
  );
}

function InfoRow({ label, value, highlight, mono }: { label: string; value: string; highlight?: boolean; mono?: boolean }) {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-md)", padding: "var(--spacing-sm) 0", borderBottom: "1px solid var(--color-border)" }}>
      <div style={{ fontWeight: 500, minWidth: 140, color: "var(--color-text-muted)" }}>{label}:</div>
      <div
        style={{
          flex: 1,
          wordBreak: "break-all",
          color: highlight ? "var(--color-secondary)" : "inherit",
          fontFamily: mono ? "monospace" : "inherit",
          fontSize: mono ? "0.875rem" : "inherit",
        }}
      >
        {value}
      </div>
    </div>
  );
}
