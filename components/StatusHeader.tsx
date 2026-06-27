import type { OverallStatus } from '@/lib/types';

interface StatusHeaderProps {
  status: OverallStatus | null;
  lastUpdated: Date | null;
}

const BADGE: Record<OverallStatus['status'], { bg: string; text: string }> = {
  GREEN: { bg: 'bg-green-400/10 border-green-400', text: 'text-green-400' },
  YELLOW: { bg: 'bg-yellow-400/10 border-yellow-400', text: 'text-yellow-400' },
  RED: { bg: 'bg-red-400/10 border-red-400', text: 'text-red-400' },
};

export default function StatusHeader({ status, lastUpdated }: StatusHeaderProps) {
  const level = status?.status ?? 'YELLOW';
  const badge = BADGE[level];
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-cyan-400 text-2xl font-bold">Control Center</h1>
        <p className="text-gray-400 text-sm">{status?.message ?? '取得中...'}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className={`rounded-full border px-4 py-1 text-sm font-semibold ${badge.bg} ${badge.text}`}>
          ● {level}
        </span>
        <span className="text-gray-400 text-xs">
          {lastUpdated ? `更新: ${lastUpdated.toLocaleTimeString('ja-JP')}` : '—'}
        </span>
      </div>
    </header>
  );
}
