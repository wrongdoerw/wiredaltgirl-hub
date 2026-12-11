export type UpstreamStatus = 'online' | 'degraded' | 'offline';

export interface TelemetryResponse {
  ok: boolean;
  upstreamStatus: UpstreamStatus;
  latencyMs: number | null;
  activeRooms: number | null;
  activeConnections: number | null;
  checkedAt: string;
}
