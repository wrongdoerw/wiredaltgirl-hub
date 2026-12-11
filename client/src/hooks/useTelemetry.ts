import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { TelemetryResponse } from '../types/telemetry';

export interface TelemetryState {
  data: TelemetryResponse | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useTelemetry(): TelemetryState {
  const [data, setData] = useState<TelemetryResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTelemetry = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch(SITE_CONFIG.telemetryEndpoint, {
        cache: 'no-store',
        signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = (await response.json()) as TelemetryResponse;
      if (!signal?.aborted) {
        setData(payload);
        setError(null);
        setLoading(false);
      }
    } catch (err) {
      if (signal?.aborted) {
        return;
      }
      setError(err instanceof Error ? err.message : 'Request failed');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchTelemetry(controller.signal);

    const intervalId = window.setInterval(() => {
      void fetchTelemetry(controller.signal);
    }, SITE_CONFIG.telemetryPollIntervalMs);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [fetchTelemetry]);

  const refresh = useCallback(() => {
    setLoading(true);
    void fetchTelemetry();
  }, [fetchTelemetry]);

  return { data, loading, error, refresh };
}
