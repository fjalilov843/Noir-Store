import { useCallback, useEffect, useState } from "react";

export type ApiStatus = "loading" | "online" | "offline";

type ProbeResult = unknown | Promise<unknown>;

type UseApiStatusOptions = {
  /** Функция проверки API. Например: () => api.get("/health") или () => getProducts() */
  probe: () => ProbeResult;
  /** Автопроверка при монтировании (по умолчанию true) */
  auto?: boolean;
};

export function useApiStatus({ probe, auto = true }: UseApiStatusOptions) {
  const [status, setStatus] = useState<ApiStatus>("loading");
  const [latency, setLatency] = useState<number | null>(null);

  const check = useCallback(async () => {
    setStatus("loading");
    setLatency(null);

    const started = performance.now();
    try {
      await probe();
      setLatency(Math.round(performance.now() - started));
      setStatus("online");
    } catch {
      setLatency(Math.round(performance.now() - started));
      setStatus("offline");
    }
  }, [probe]);

  useEffect(() => {
    if (!auto) return;
    check();
  }, [auto, check]);

  return { status, latency, recheck: check };
}
