'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchStatus, fetchApps, fetchSystem, fetchDeploys } from '@/lib/api';
import { REFRESH_INTERVAL } from '@/lib/constants';
import type { AppInfo, SystemMetrics, DeployRecord, OverallStatus } from '@/lib/types';

interface ControlCenterState {
  status: OverallStatus | null;
  apps: AppInfo[];
  metrics: SystemMetrics | null;
  deploys: DeployRecord[];
  lastUpdated: Date | null;
  isLoading: boolean;
  reload: () => Promise<void>;
}

// 全APIをまとめて取得し、REFRESH_INTERVALごとにポーリングするhook。
// データ取得の責務のみを持ち、表示はcomponents側で行う。
export function useControlCenter(): ControlCenterState {
  const [status, setStatus] = useState<OverallStatus | null>(null);
  const [apps, setApps] = useState<AppInfo[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [deploys, setDeploys] = useState<DeployRecord[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    const [s, a, m, d] = await Promise.all([
      fetchStatus(),
      fetchApps(),
      fetchSystem(),
      fetchDeploys(),
    ]);
    setStatus(s);
    setApps(a ?? []);
    setMetrics(m);
    setDeploys(d ?? []);
    setLastUpdated(new Date());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, REFRESH_INTERVAL);
    return () => clearInterval(timer);
  }, [load]);

  return { status, apps, metrics, deploys, lastUpdated, isLoading, reload: load };
}
