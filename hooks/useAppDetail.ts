'use client';

import { useEffect, useState } from 'react';
import { fetchAppMetrics, fetchAccessLog } from '@/lib/api';
import type { AppMetrics, AccessLog } from '@/lib/types';

interface AppDetailState {
  metrics: AppMetrics | null;
  accessLog: AccessLog | null;
  isLoading: boolean;
}

// 選択中アプリ(appId)のメトリクスとアクセスログを取得するhook。
// appIdがnullの間は何もせず空の状態を返す。
export function useAppDetail(appId: string | null): AppDetailState {
  const [metrics, setMetrics] = useState<AppMetrics | null>(null);
  const [accessLog, setAccessLog] = useState<AccessLog | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!appId) {
      setMetrics(null);
      setAccessLog(null);
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    setMetrics(null);
    setAccessLog(null);
    (async () => {
      const [m, a] = await Promise.all([fetchAppMetrics(appId), fetchAccessLog(appId)]);
      if (cancelled) return;
      setMetrics(m);
      setAccessLog(a);
      setIsLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [appId]);

  return { metrics, accessLog, isLoading };
}
