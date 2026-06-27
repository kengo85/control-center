export interface AppInfo {
  name: string;
  url: string;
  status: 'running' | 'stopped' | 'error';
  lastDeployAt: string;
}

export interface SystemMetrics {
  cpuPercent: number;
  memPercent: number;
  diskPercent: number;
}

export interface DeployRecord {
  id: string;
  appName: string;
  status: 'success' | 'failed';
  deployedAt: string;
  url: string;
}

export interface OverallStatus {
  status: 'GREEN' | 'YELLOW' | 'RED';
  message: string;
}
