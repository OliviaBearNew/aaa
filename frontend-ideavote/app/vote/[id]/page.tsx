"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ethers } from "ethers";
import { IdeaVoteRegistryABI } from "@/abi/IdeaVoteRegistryABI";
import { IdeaVoteRegistryAddresses } from "@/abi/IdeaVoteRegistryAddresses";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { useFhevm } from "@/fhevm/useFhevm";

export default function VoteOnlyPage() {
  const { id } = useParams() as { id: string };
  const ideaId = Number(id);
  const router = useRouter();

  const [provider, setProvider] = useState<any>();
  const [chainId, setChainId] = useState<number>();
  const [message, setMessage] = useState("");
  const [idea, setIdea] = useState<any>();
  const [selected, setSelected] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [hasVoted, setHasVoted] = useState<boolean>(false);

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

  // FHEVM instance for encrypted voting
  const { instance } = useFhevm({ provider, chainId, enabled: Boolean(provider) });

  const load = async () => {
    try {
      if (!provider || !contractInfo.address) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const addr = await s.getAddress();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, rp);
      const res = await c.getIdea(BigInt(ideaId));
      const voted: boolean = await c.hasVoted(ideaId, addr);
      setHasVoted(voted);
      setIdea({
        author: res[0] as string,
        metadataURI: res[1] as string,
        submitTime: Number(res[2]),
        startTime: Number(res[3]),
        endTime: Number(res[4]),
        options: res[5] as string[],
      });
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [contractInfo.address]);

  const doVote = async () => {
    try {
      if (!provider || !contractInfo.address || hasVoted || !instance) return;
      setLoading(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, s);

      // Encrypted vote (identical to idea page)
      const input = instance.createEncryptedInput(contractInfo.address, await s.getAddress());
      input.add32(1);
      const enc = await input.encrypt();

      const tx = await c.vote(BigInt(ideaId), selected, enc.handles[0], enc.inputProof);
      setMessage(`⏳ Voting: ${tx.hash}`);
      const r = await tx.wait();
      setMessage(`✅ Vote submitted! Status: ${r?.status}`);
      setHasVoted(true);
      await load();
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <h2>Vote — Idea #{ideaId}</h2>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--spacing-xl)" }}>
          This page is dedicated to voting only. Statistics and decryption are available on the idea details page.
        </p>

        {message && (
          <div style={{ padding: "var(--spacing-md)", background: "rgba(239,68,68,0.1)", border: "1px solid var(--color-error)", borderRadius: "var(--radius)", marginBottom: "var(--spacing-lg)" }}>{message}</div>
        )}

        <Card>
          {!idea ? (
            <p style={{ color: "var(--color-text-muted)" }}>Loading...</p>
          ) : (
            <div style={{ display: "grid", gap: "var(--spacing-md)" }}>
              <div>Start: {new Date(idea.startTime * 1000).toLocaleString()}</div>
              <div>End: {new Date(idea.endTime * 1000).toLocaleString()}</div>
              <div>
                <div style={{ fontWeight: 500, color: "var(--color-text-muted)", marginBottom: 4 }}>Options</div>
                <div style={{ display: "grid", gap: 8 }}>
                  {(idea.options ?? []).map((opt: string, idx: number) => (
                    <label key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input type="radio" name="choice" checked={selected === idx} onChange={() => setSelected(idx)} />
                      <span style={{ fontWeight: 600 }}>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: "var(--spacing-md)" }}>
                <Button onClick={() => router.push(`/idea/${ideaId}`)} variant="outline">View Details</Button>
                <Button onClick={doVote} disabled={hasVoted || loading || Date.now()/1000 < (idea?.startTime ?? 0) || Date.now()/1000 > (idea?.endTime ?? Number.MAX_SAFE_INTEGER)} variant="primary">
                  {hasVoted ? "Already Voted" : "Vote"}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}


