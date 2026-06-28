'use client';

import { useState } from 'react';
import { ExternalLink, Play, Square, RotateCw, Loader2 } from 'lucide-react';
import type { AppInfo, AppAction } from '@/lib/types';

interface AppCardProps {
  app: AppInfo;
  onAction: (action: AppAction) => void | Promise<void>;
  onSelect: () => void;
  isSelected: boolean;
}

const STATUS_STYLE: Record<AppInfo['status'], { dot: string; label: string; text: string }> = {
  running: { dot: 'bg-green-400', label: '稼働中', text: 'text-green-400' },
  stopped: { dot: 'bg-gray-500', label: '停止', text: 'text-gray-400' },
  error: { dot: 'bg-red-400', label: 'エラー', text: 'text-red-400' },
};

export default function AppCard({ app, onAction, onSelect, isSelected }: AppCardProps) {
  const [pending, setPending] = useState<AppAction | null>(null);
  const s = STATUS_STYLE[app.status];
  const running = app.status === 'running';

  async function run(action: AppAction) {
    setPending(action);
    try {
      await onAction(action);
    } finally {
      setPending(null);
    }
  }

  const buttons: { action: AppAction; label: string; Icon: typeof Play; enabled: boolean }[] = [
    { action: 'start', label: '起動', Icon: Play, enabled: !running },
    { action: 'stop', label: '停止', Icon: Square, enabled: running },
    { action: 'restart', label: '再起動', Icon: RotateCw, enabled: running },
  ];

  return (
    <div
      className={`bg-gray-900 rounded-xl p-6 shadow-lg flex flex-col gap-3 border ${
        isSelected ? 'border-cyan-400' : 'border-transparent'
      }`}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onSelect}
          className="text-gray-100 font-medium truncate hover:text-cyan-400 text-left"
        >
          {app.name}
        </button>
        <span className={`flex items-center gap-2 text-sm shrink-0 ${s.text}`}>
          <span className={`h-2 w-2 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>

      {app.url && (
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-cyan-400 text-sm hover:underline break-all"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          {app.url}
        </a>
      )}

      <div className="flex gap-2">
        {buttons.map(({ action, label, Icon, enabled }) => {
          const disabled = !enabled || pending !== null;
          const active = pending === action;
          return (
            <button
              key={action}
              type="button"
              disabled={disabled}
              onClick={() => run(action)}
              className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-3 py-1.5 text-sm text-gray-200 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {active ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
