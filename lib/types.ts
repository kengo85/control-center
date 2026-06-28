export interface AppInfo {
  id: string;
  name: string;
  url: string;
  status: 'running' | 'stopped' | 'error';
  lastDeployAt: string;
}

export interface AppMetrics {
  cpuPercent: number;
  memUsed: number;
  memLimit: number;
  memPercent: number;
  netIn: string;
  netOut: string;
}

export interface AccessLog {
  total: number;
  last1h: number;
  statusCodes: Record<string, number>;
}

export interface QuickLink {
  label: string;
  url: string;
  icon: string;
}

export type AppAction = 'start' | 'stop' | 'restart';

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
