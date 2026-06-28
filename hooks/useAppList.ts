'use client';

import { useCallback, useState } from 'react';
import { postAppAction } from '@/lib/api';
import type { AppAction } from '@/lib/types';

interface UseAppListResult {
  handleAction: (appId: string, action: AppAction) => Promise<void>;
  selectedAppId: string | null;
  setSelectedAppId: (id: string | null) => void;
  isActing: string | null;
}

// アプリの操作(start/stop/restart)と詳細パネルの選択状態を管理するhook。
// onChanged は操作完了後にアプリ一覧を再取得するためのコールバック。
export function useAppList(onChanged: () => Promise<void> | void): UseAppListResult {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [isActing, setIsActing] = useState<string | null>(null);

  const handleAction = useCallback(
    async (appId: string, action: AppAction) => {
      setIsActing(appId);
      try {
        await postAppAction(appId, action);
        await onChanged();
      } finally {
        setIsActing(null);
      }
    },
    [onChanged]
  );

  return { handleAction, selectedAppId, setSelectedAppId, isActing };
}
