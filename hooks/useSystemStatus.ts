'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchStatus } from '@/lib/api';
import { REFRESH_INTERVAL } from '@/lib/constants';
import type { OverallStatus } from '@/lib/types';

// /api/status だけを単独で取得・ポーリングするhook（全体ステータス表示用）。
export function useSystemStatus(): { status: OverallStatus | null; lastUpdated: Date | null } {
  const [status, setStatus] = useState<OverallStatus | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setStatus(await fetchStatus());
    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, REFRESH_INTERVAL);
    return () => clearInterval(timer);
  }, [load]);

  return { status, lastUpdated };
}
