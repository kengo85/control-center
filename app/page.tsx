'use client';

import { useControlCenter } from '@/hooks/useControlCenter';
import StatusHeader from '@/components/StatusHeader';
import SystemMetrics from '@/components/SystemMetrics';
import AppList from '@/components/AppList';
import DeployHistory from '@/components/DeployHistory';

export default function Page() {
  const { status, apps, metrics, deploys, lastUpdated } = useControlCenter();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 flex flex-col gap-8">
      <StatusHeader status={status} lastUpdated={lastUpdated} />
      <SystemMetrics metrics={metrics} />
      <AppList apps={apps} />
      <DeployHistory deploys={deploys} />
    </main>
  );
}
