// Cloudflare Tunnel で monitor.okd-dev.com/api → localhost:3001(monitor-api) にルーティングする前提。
// フロントと同一オリジンなのでCORS不要。
export const API_BASE_URL = 'https://monitor.okd-dev.com/api';
export const REFRESH_INTERVAL = 30000;
