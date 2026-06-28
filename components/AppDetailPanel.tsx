'use client';

import { X, ExternalLink } from 'lucide-react';
import MetricBar from './MetricBar';
import type { AppInfo, AppMetrics, AccessLog } from '@/lib/types';

interface AppDetailPanelProps {
  app: AppInfo;
  metrics: AppMetrics | null;
  accessLog: AccessLog | null;
  isLoading: boolean;
  onClose: () => void;
}

const COOLIFY_URL = 'https://coolify.okd-dev.com';

function colorFor(pct: number): string {
  if (pct >= 90) return 'bg-red-400';
  if (pct >= 70) return 'bg-yellow-400';
  return 'bg-cyan-400';
}

export default function AppDetailPanel({ app, metrics, accessLog, isLoading, onClose }: AppDetailPanelProps) {
  const codes = Object.entries(accessLog?.statusCodes ?? {});
  return (
    <section className="bg-gray-900 rounded-xl p-6 shadow-lg flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-gray-100 text-lg font-semibold truncate">{app.name}</h3>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COOLIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-3 py-1.5 text-sm text-cyan-400 hover:bg-gray-700"
          >
            <ExternalLink className="h-4 w-4" />
            Coolifyで開く
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="text-gray-400 hover:text-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <p className="text-gray-400 text-sm">読み込み中...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricBar label="CPU" value={metrics?.cpuPercent ?? 0} unit="%" colorClass={colorFor(metrics?.cpuPercent ?? 0)} />
            <MetricBar label="メモリ" value={metrics?.memPercent ?? 0} unit="%" colorClass={colorFor(metrics?.memPercent ?? 0)} />
          </div>
          {metrics && (
            <p className="text-gray-400 text-xs -mt-2">
              メモリ {metrics.memUsed}MB / {metrics.memLimit}MB ・ 通信 ↓{metrics.netIn} ↑{metrics.netOut}
            </p>
          )}

          <div className="bg-gray-800 rounded-lg p-4">
            <h4 className="text-gray-300 text-sm font-medium mb-3">アクセス数</h4>
            <div className="flex gap-8">
              <div>
                <p className="text-gray-100 text-2xl font-semibold">{accessLog?.total ?? 0}</p>
                <p className="text-gray-400 text-xs">累計(直近1000)</p>
              </div>
              <div>
                <p className="text-gray-100 text-2xl font-semibold">{accessLog?.last1h ?? 0}</p>
                <p className="text-gray-400 text-xs">直近1時間</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {codes.length === 0 ? (
                <span className="text-gray-500 text-xs">ステータスコードの記録なし</span>
              ) : (
                codes.map(([code, count]) => (
                  <span key={code} className="rounded bg-gray-700 px-2 py-0.5 text-xs text-gray-200">
                    {code}: {count}
                  </span>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
