import { API_BASE_URL } from './constants';
import type {
  AppInfo,
  SystemMetrics,
  DeployRecord,
  OverallStatus,
  AppMetrics,
  AccessLog,
  QuickLink,
  AppAction,
} from './types';

// monitor-api(/api/*)のレスポンスをUI用の型に正規化する層。
// バックエンドの生フォーマットをcomponentsに漏らさないため、ここで吸収する。

// path は API_BASE_URL からの相対（先頭スラッシュ付き、例: '/status'）。
// API_BASE_URL 末尾の /api と合わさり monitor-api の /api/status 等になる。
async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const body = await res.json();
    // monitor-apiは { ok, data } 形式で返す
    return (body?.data ?? null) as T | null;
  } catch {
    return null;
  }
}

// 文字列("20G"等)や数値から先頭の数値部分を取り出す
function num(v: unknown): number {
  const n = parseFloat(String(v ?? ''));
  return Number.isFinite(n) ? n : 0;
}

export async function fetchStatus(): Promise<OverallStatus | null> {
  const data = await getJson<{ overall?: string; apps?: { failed?: number; running?: number; total?: number } }>(
    '/status'
  );
  if (!data) return null;
  // monitor-apiの overall(ok/warning/error) を GREEN/YELLOW/RED に変換する
  const status: OverallStatus['status'] =
    data.overall === 'ok' ? 'GREEN' : data.overall === 'error' ? 'RED' : 'YELLOW';
  const apps = data.apps ?? {};
  const message =
    status === 'GREEN'
      ? `全${apps.total ?? 0}アプリ正常稼働中`
      : status === 'RED'
        ? '重大な障害が発生しています'
        : `${apps.failed ?? 0}件のアプリに注意が必要です`;
  return { status, message };
}

export async function fetchApps(): Promise<AppInfo[] | null> {
  const data = await getJson<
    Array<{ id: string; name: string; status: string; fqdn: string; updatedAt: string }>
  >('/apps');
  if (!data) return null;
  return data.map((a) => ({
    id: a.id,
    name: a.name,
    url: a.fqdn || '',
    status: a.status?.startsWith('running')
      ? 'running'
      : a.status?.includes('exited') || a.status?.includes('stopped')
        ? 'stopped'
        : 'error',
    lastDeployAt: a.updatedAt || '',
  }));
}

export async function fetchSystem(): Promise<SystemMetrics | null> {
  const data = await getJson<{
    cpu?: { used: number; total: number };
    memory?: { used: number; total: number };
    disk?: { used: string; total: string };
  }>('/system');
  if (!data) return null;
  const cpuTotal = num(data.cpu?.total) || 100;
  const memTotal = num(data.memory?.total) || 1;
  const diskTotal = num(data.disk?.total) || 1;
  return {
    cpuPercent: Math.round((num(data.cpu?.used) / cpuTotal) * 100),
    memPercent: Math.round((num(data.memory?.used) / memTotal) * 100),
    diskPercent: Math.round((num(data.disk?.used) / diskTotal) * 100),
  };
}

export async function fetchDeploys(): Promise<DeployRecord[] | null> {
  const data = await getJson<
    Array<{ id: string | number; appName: string; status: string; createdAt: string }>
  >('/deploys');
  if (!data) return null;
  return data.map((d) => ({
    id: String(d.id),
    appName: d.appName || '-',
    status: d.status === 'finished' || d.status === 'success' ? 'success' : 'failed',
    deployedAt: d.createdAt || '',
    url: '',
  }));
}

export function fetchAppMetrics(id: string): Promise<AppMetrics | null> {
  return getJson<AppMetrics>(`/apps/${id}/metrics`);
}

export function fetchAccessLog(id: string): Promise<AccessLog | null> {
  return getJson<AccessLog>(`/apps/${id}/accesslog`);
}

export async function fetchLinks(): Promise<QuickLink[]> {
  return (await getJson<QuickLink[]>('/links')) ?? [];
}

// アプリ操作(start/stop/restart)。成功なら true。
export async function postAppAction(id: string, action: AppAction): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/apps/${id}/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    if (!res.ok) return false;
    const body = await res.json();
    return body?.ok === true;
  } catch {
    return false;
  }
}
