import type { DeployRecord } from '@/lib/types';

interface DeployHistoryProps {
  deploys: DeployRecord[];
}

function formatTime(iso: string): string {
  if (!iso) return '-';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('ja-JP');
}

export default function DeployHistory({ deploys }: DeployHistoryProps) {
  const recent = deploys.slice(0, 10);
  return (
    <section>
      <h2 className="text-gray-100 text-lg font-semibold mb-3">デプロイ履歴</h2>
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
        {recent.length === 0 ? (
          <p className="text-gray-400 text-sm">デプロイ履歴がありません</p>
        ) : (
          <ol className="relative border-l border-gray-700 ml-2">
            {recent.map((d) => (
              <li key={d.id} className="mb-5 ml-4 last:mb-0">
                <span
                  className={`absolute -left-[5px] h-2.5 w-2.5 rounded-full ${
                    d.status === 'success' ? 'bg-green-400' : 'bg-red-400'
                  }`}
                />
                <div className="flex items-center justify-between">
                  <span className="text-gray-100 text-sm font-medium">{d.appName}</span>
                  <span
                    className={`text-xs ${d.status === 'success' ? 'text-green-400' : 'text-red-400'}`}
                  >
                    {d.status === 'success' ? '成功' : '失敗'}
                  </span>
                </div>
                <span className="text-gray-400 text-xs">{formatTime(d.deployedAt)}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
