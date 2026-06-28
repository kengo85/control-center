'use client';

import { useEffect, useState } from 'react';
import { useControlCenter } from '@/hooks/useControlCenter';
import { useAppList } from '@/hooks/useAppList';
import { useAppDetail } from '@/hooks/useAppDetail';
import { fetchLinks } from '@/lib/api';
import type { QuickLink } from '@/lib/types';
import StatusHeader from '@/components/StatusHeader';
import QuickLinks from '@/components/QuickLinks';
import SystemMetrics from '@/components/SystemMetrics';
import AppCard from '@/components/AppCard';
import AppDetailPanel from '@/components/AppDetailPanel';
import DeployHistory from '@/components/DeployHistory';

export default function Page() {
  const { status, apps, metrics, deploys, lastUpdated, reload } = useControlCenter();
  const { handleAction, selectedAppId, setSelectedAppId } = useAppList(reload);
  const { metrics: appMetrics, accessLog, isLoading } = useAppDetail(selectedAppId);
  const [links, setLinks] = useState<QuickLink[]>([]);

  useEffect(() => {
    fetchLinks().then(setLinks);
  }, []);

  const selectedApp = apps.find((a) => a.id === selectedAppId) ?? null;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 flex flex-col gap-8">
      <StatusHeader status={status} lastUpdated={lastUpdated} />
      <QuickLinks links={links} />
      <SystemMetrics metrics={metrics} />

      <section>
        <h2 className="text-gray-100 text-lg font-semibold mb-3">アプリ一覧</h2>
        {apps.length === 0 ? (
          <div className="bg-gray-900 rounded-xl p-6 shadow-lg text-gray-400 text-sm">
            アプリがありません
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {apps.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                isSelected={app.id === selectedAppId}
                onSelect={() => setSelectedAppId(app.id === selectedAppId ? null : app.id)}
                onAction={(action) => handleAction(app.id, action)}
              />
            ))}
          </div>
        )}
      </section>

      {selectedApp && (
        <AppDetailPanel
          app={selectedApp}
          metrics={appMetrics}
          accessLog={accessLog}
          isLoading={isLoading}
          onClose={() => setSelectedAppId(null)}
        />
      )}

      <DeployHistory deploys={deploys} />
    </main>
  );
}
