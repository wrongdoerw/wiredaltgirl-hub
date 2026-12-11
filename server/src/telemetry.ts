export type UpstreamStatus = 'online' | 'degraded' | 'offline';

export interface TelemetryPayload {
  ok: boolean;
  upstreamStatus: UpstreamStatus;
  latencyMs: number | null;
  activeRooms: number | null;
  activeConnections: number | null;
  checkedAt: string;
}

const DEFAULT_UPSTREAM_URL = 'https://planningpoker.wiredaltgirl.xyz/api/health';
const FETCH_TIMEOUT_MS = 4_000;
const CACHE_TTL_MS = 10_000;

interface CacheEntry {
  data: TelemetryPayload;
  expiresAt: number;
}

let cachedEntry: CacheEntry | null = null;
let inflightRequest: Promise<TelemetryPayload> | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readNumericField(
  source: Record<string, unknown>,
  keys: readonly string[],
): number | null {
  for (const key of keys) {
    const val = source[key];
    if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
      return val;
    }
  }
  return null;
}

function extractMetrics(payload: unknown): {
  activeRooms: number | null;
  activeConnections: number | null;
  reportedStatus: string | null;
  reportedOk: boolean | null;
} {
  if (!isRecord(payload)) {
    return {
      activeRooms: null,
      activeConnections: null,
      reportedStatus: null,
      reportedOk: null,
    };
  }

  const nestedMetrics = isRecord(payload.metrics)
    ? payload.metrics
    : isRecord(payload.stats)
      ? payload.stats
      : null;

  const roomKeys = ['activeRooms', 'rooms', 'roomsCount', 'roomCount'] as const;
  const connKeys = [
    'activeConnections',
    'connections',
    'wsConnections',
    'sockets',
    'connectedClients',
    'clients',
  ] as const;

  const activeRooms =
    readNumericField(payload, roomKeys) ??
    (nestedMetrics ? readNumericField(nestedMetrics, roomKeys) : null);

  const activeConnections =
    readNumericField(payload, connKeys) ??
    (nestedMetrics ? readNumericField(nestedMetrics, connKeys) : null);

  const reportedStatus =
    typeof payload.status === 'string' ? payload.status.toLowerCase() : null;
  const reportedOk = typeof payload.ok === 'boolean' ? payload.ok : null;

  return { activeRooms, activeConnections, reportedStatus, reportedOk };
}

async function fetchUpstreamTelemetry(): Promise<TelemetryPayload> {
  const upstreamUrl = process.env.TELEMETRY_UPSTREAM_URL || DEFAULT_UPSTREAM_URL;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  const startedAt = performance.now();

  try {
    const response = await fetch(upstreamUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'wiredaltgirl-hub-telemetry/1.0',
      },
      signal: controller.signal,
    });

    const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
    const checkedAt = new Date().toISOString();

    let parsedBody: unknown = null;
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }

    const { activeRooms, activeConnections, reportedStatus, reportedOk } =
      extractMetrics(parsedBody);

    if (!response.ok) {
      const isGatewayDown =
        response.status === 502 ||
        response.status === 503 ||
        response.status === 504;

      return {
        ok: false,
        upstreamStatus: isGatewayDown ? 'offline' : 'degraded',
        latencyMs,
        activeRooms,
        activeConnections,
        checkedAt,
      };
    }

    const explicitlyDegraded =
      reportedOk === false ||
      reportedStatus === 'degraded' ||
      reportedStatus === 'error' ||
      reportedStatus === 'unhealthy';

    const upstreamStatus: UpstreamStatus = explicitlyDegraded
      ? 'degraded'
      : 'online';

    return {
      ok: upstreamStatus === 'online',
      upstreamStatus,
      latencyMs,
      activeRooms,
      activeConnections,
      checkedAt,
    };
  } catch {
    return {
      ok: false,
      upstreamStatus: 'offline',
      latencyMs: null,
      activeRooms: null,
      activeConnections: null,
      checkedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getTelemetry(): Promise<TelemetryPayload> {
  const now = Date.now();
  if (cachedEntry && now < cachedEntry.expiresAt) {
    return cachedEntry.data;
  }

  if (!inflightRequest) {
    inflightRequest = fetchUpstreamTelemetry()
      .then((data) => {
        cachedEntry = {
          data,
          expiresAt: Date.now() + CACHE_TTL_MS,
        };
        return data;
      })
      .finally(() => {
        inflightRequest = null;
      });
  }

  return inflightRequest;
}
