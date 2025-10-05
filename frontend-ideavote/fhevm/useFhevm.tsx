"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFhevmInstance } from "./internal/fhevm";

export type FhevmGoState = "idle" | "loading" | "ready" | "error";

export function useFhevm(parameters: {
  provider: any;
  chainId?: number;
  initialMockChains?: Record<number, string>;
  enabled?: boolean;
}) {
  const { provider, initialMockChains, enabled = true } = parameters;
  const abortRef = useRef<AbortController | null>(null);
  const [state, setState] = useState<FhevmGoState>("idle");
  const [instance, setInstance] = useState<any>();
  const [error, setError] = useState<any>();
  const [status, setStatus] = useState<
    "sdk-loading" | "sdk-loaded" | "sdk-initializing" | "sdk-initialized" | "creating" | undefined
  >();

  const go = useCallback(async () => {
    if (!enabled || !provider) return;
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    setState("loading");
    setError(undefined);
    try {
      const inst = await createFhevmInstance({
        provider,
        mockChains: initialMockChains,
        signal: ac.signal,
        onStatusChange: (s) => setStatus(s),
      });
      setInstance(inst);
      setState("ready");
    } catch (e) {
      setError(e);
      setState("error");
    }
  }, [enabled, provider, initialMockChains]);

  useEffect(() => {
    go();
    return () => abortRef.current?.abort();
  }, [go]);

  return useMemo(() => ({ instance, state, error, status }), [instance, state, error, status]);
}



