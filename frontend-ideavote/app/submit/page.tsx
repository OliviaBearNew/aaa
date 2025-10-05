"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ethers } from "ethers";
import { useFhevm } from "@/fhevm/useFhevm";
import { IdeaVoteRegistryABI } from "@/abi/IdeaVoteRegistryABI";
import { IdeaVoteRegistryAddresses } from "@/abi/IdeaVoteRegistryAddresses";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";

export default function SubmitPage() {
  const router = useRouter();
  const [provider, setProvider] = useState<any>();
  const [chainId, setChainId] = useState<number>();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [metadataURI, setMetadataURI] = useState("");
  const [choices, setChoices] = useState<string>("Yes,No");
  const [startLocal, setStartLocal] = useState<string>(""); // yyyy-MM-ddTHH:mm
  const [endLocal, setEndLocal] = useState<string>("");
  const DEFAULT_DURATION_SECONDS = 7 * 24 * 60 * 60; // 7 days fallback
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const doSubmit = async () => {
    try {
      if (!provider || !contractInfo.address) return;
      setIsSubmitting(true);
      const rp = new ethers.BrowserProvider(provider);
      const s = await rp.getSigner();
      const c = new ethers.Contract(contractInfo.address, contractInfo.abi, s);
      const arr = choices.split(",").map((s: string) => s.trim()).filter(Boolean);

      // compute start/end from local datetime; provide sensible defaults
      const now = new Date();
      let startTs = Math.floor((startLocal ? new Date(startLocal) : new Date(now.getTime() + 5 * 60 * 1000)).getTime() / 1000);
      let endTs = Math.floor((endLocal ? new Date(endLocal) : new Date((startLocal ? new Date(startLocal).getTime() : now.getTime() + 5 * 60 * 1000) + DEFAULT_DURATION_SECONDS * 1000)).getTime() / 1000);

      if (startTs < Math.floor(now.getTime() / 1000)) {
        setMessage("❌ Start time must be in the future.");
        setIsSubmitting(false);
        return;
      }
      if (endTs <= startTs) {
        setMessage("❌ End time must be greater than start time.");
        setIsSubmitting(false);
        return;
      }
      const dur = endTs - startTs;
      const max = 90 * 24 * 60 * 60; // 90 days
      if (dur < 60 || dur > max) {
        setMessage("❌ Duration must be between 60 seconds and 90 days.");
        setIsSubmitting(false);
        return;
      }

      const tx = await c.submitIdea(metadataURI, arr, BigInt(startTs), BigInt(endTs));
      setMessage(`✅ Submitting: ${tx.hash}`);
      const r = await tx.wait();
      setMessage(`🎉 Idea submitted successfully! Status: ${r?.status}`);

      // Try to parse IdeaSubmitted event to get ideaId and redirect
      try {
        const iface = new ethers.Interface(IdeaVoteRegistryABI.abi as any);
        for (const log of r?.logs ?? []) {
          if (String(log.address).toLowerCase() !== String(contractInfo.address).toLowerCase()) continue;
          try {
            const parsed = iface.parseLog({ topics: log.topics as any, data: log.data as any });
            if (parsed?.name === "IdeaSubmitted") {
              const ideaId = Number(parsed.args?.ideaId ?? parsed.args?.[1]);
              if (!Number.isNaN(ideaId)) {
                router.push(`/idea/${ideaId}`);
                break;
              }
            }
          } catch {}
        }
      } catch {}
      setTitle("");
      setDescription("");
      setMetadataURI("");
    } catch (e: any) {
      setMessage(`❌ Error: ${e?.message ?? e}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container" style={{ paddingTop: "var(--spacing-2xl)", paddingBottom: "var(--spacing-2xl)" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <h2 style={{ marginBottom: "var(--spacing-sm)" }}>Submit Your Idea</h2>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--spacing-xl)" }}>
          Share your creative concept with the community. Upload your metadata to IPFS first, then paste the URI below.
        </p>

        <Card>
          <div style={{ display: "grid", gap: "var(--spacing-lg)" }}>
            <div>
              <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>
                Title <span style={{ color: "var(--color-text-muted)" }}>(for display, not on-chain)</span>
              </label>
              <Input value={title} onChange={setTitle} placeholder="Enter a catchy title..." />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>
                Description <span style={{ color: "var(--color-text-muted)" }}>(for display, not on-chain)</span>
              </label>
              <Input
                value={description}
                onChange={setDescription}
                placeholder="Describe your idea in detail..."
                multiline
                rows={5}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>
                Metadata URI <span style={{ color: "var(--color-error)" }}>*</span>
              </label>
              <Input value={metadataURI} onChange={setMetadataURI} placeholder="ipfs://..." />
              <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", marginTop: "var(--spacing-xs)" }}>
                Upload your JSON metadata and cover image to IPFS (Pinata, Web3.Storage, etc.)
              </p>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>
                Choices (comma-separated)
              </label>
              <Input value={choices} onChange={setChoices} placeholder="Yes,No" />
              <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", marginTop: "var(--spacing-xs)" }}>
                Example: "Yes,No" or "A,B,C" (2–10 options)
              </p>
            </div>

            <div style={{ display: "grid", gap: "var(--spacing-md)", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <div>
                <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>Voting Start (local)</label>
                <input
                  type="datetime-local"
                  value={startLocal}
                  onChange={(e) => setStartLocal(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    background: "var(--color-bg)",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius)",
                    color: "var(--color-text)",
                    fontSize: "1rem",
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "var(--spacing-xs)", fontWeight: 500 }}>Voting End (local)</label>
                <input
                  type="datetime-local"
                  value={endLocal}
                  onChange={(e) => setEndLocal(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    background: "var(--color-bg)",
                    border: "2px solid var(--color-border)",
                    borderRadius: "var(--radius)",
                    color: "var(--color-text)",
                    fontSize: "1rem",
                  }}
                />
              </div>
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
              If empty, default is Start = now + 5 minutes, End = Start + 7 days. Duration must be 60s–90d.
            </p>

            <Button
              onClick={doSubmit}
              disabled={!contractInfo.address || !metadataURI || isSubmitting}
              fullWidth
              size="lg"
            >
              {isSubmitting ? "Submitting..." : "Submit Idea On-Chain"}
            </Button>

            {message && (
              <div
                style={{
                  padding: "var(--spacing-md)",
                  background: message.includes("❌") ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
                  border: `1px solid ${message.includes("❌") ? "var(--color-error)" : "var(--color-success)"}`,
                  borderRadius: "var(--radius)",
                  fontSize: "0.9375rem",
                }}
              >
                {message}
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
