import { ethers } from "ethers";

// Read on-chain Voted events and aggregate per-day and cumulative series
export async function fetchVoteSeries(
  provider: any,
  contractAddress: `0x${string}`,
  abi: any,
  ideaId: number,
  fromBlock?: number,
  toBlock?: number
) {
  const rp = new ethers.BrowserProvider(provider);
  const runner = await rp.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, runner);
  // Use ethers v6 queryFilter API instead of building topics manually
  const filter = (contract as any).filters?.Voted
    ? (contract as any).filters.Voted(null, BigInt(ideaId), null)
    : undefined;

  const logs = await contract.queryFilter(
    filter ?? "Voted",
    fromBlock ?? 0,
    toBlock ?? "latest"
  );

  // Aggregate by date
  const daily: Record<string, number> = {};
  let cumulative: number[] = [];
  let labels: string[] = [];
  let total = 0;

  for (const l of logs as any[]) {
    const bn: number = typeof l.blockNumber === "number" ? l.blockNumber : parseInt(l.blockNumber, 16);
    const tsMs = await rp.getBlock(bn).then((b) => Number(b?.timestamp ?? 0) * 1000);
    const day = new Date(tsMs).toISOString().slice(0, 10);
    daily[day] = (daily[day] ?? 0) + 1;
  }

  const days = Object.keys(daily).sort();
  for (const d of days) {
    total += daily[d];
    labels.push(d);
    cumulative.push(total);
  }

  const perDay = days.map((d) => daily[d]);
  return { labels, cumulative, perDay };
}


