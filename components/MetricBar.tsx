interface MetricBarProps {
  label: string;
  value: number;
  unit: string;
  colorClass: string;
}

// 共通プログレスバー。値の範囲は0-100想定でクランプする。
export default function MetricBar({ label, value, unit, colorClass }: MetricBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className="text-gray-100 text-2xl font-semibold">
          {value}
          <span className="text-gray-400 text-base ml-1">{unit}</span>
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-gray-800 overflow-hidden">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
