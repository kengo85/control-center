import type { AppInfo } from '@/lib/types';

interface AppListProps {
  apps: AppInfo[];
}

const STATUS_STYLE: Record<AppInfo['status'], { dot: string; label: string; text: string }> = {
  running: { dot: 'bg-green-400', label: '稼働中', text: 'text-green-400' },
  stopped: { dot: 'bg-gray-500', label: '停止', text: 'text-gray-400' },
  error: { dot: 'bg-red-400', label: 'エラー', text: 'text-red-400' },
};

export default function AppList({ apps }: AppListProps) {
  return (
    <section>
      <h2 className="text-gray-100 text-lg font-semibold mb-3">アプリ一覧</h2>
      {apps.length === 0 ? (
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg text-gray-400 text-sm">
          アプリがありません
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {apps.map((app) => {
            const s = STATUS_STYLE[app.status];
            return (
              <div key={app.name} className="bg-gray-900 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-100 font-medium truncate">{app.name}</span>
                  <span className={`flex items-center gap-2 text-sm ${s.text}`}>
                    <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                    {s.label}
                  </span>
                </div>
                {app.url && (
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 text-sm hover:underline break-all"
                  >
                    {app.url}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
