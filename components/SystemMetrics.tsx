import type { SystemMetrics as Metrics } from '@/lib/types';
import MetricBar from './MetricBar';

interface SystemMetricsProps {
  metrics: Metrics | null;
}

// 使用率が高いほど赤に近づける（70%/90%を閾値にする）
function colorFor(pct: number): string {
  if (pct >= 90) return 'bg-red-400';
  if (pct >= 70) return 'bg-yellow-400';
  return 'bg-cyan-400';
}

export default function SystemMetrics({ metrics }: SystemMetricsProps) {
  const cpu = metrics?.cpuPercent ?? 0;
  const mem = metrics?.memPercent ?? 0;
  const disk = metrics?.diskPercent ?? 0;
  return (
    <section>
      <h2 className="text-gray-100 text-lg font-semibold mb-3">システムメトリクス</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricBar label="CPU" value={cpu} unit="%" colorClass={colorFor(cpu)} />
        <MetricBar label="メモリ" value={mem} unit="%" colorClass={colorFor(mem)} />
        <MetricBar label="ディスク" value={disk} unit="%" colorClass={colorFor(disk)} />
      </div>
    </section>
  );
}
