/**
 * Determines whether the current hostname is allowed to access the Admin Portal.
 *
 * - Set `VITE_ADMIN_HOSTS` (comma-separated, e.g. `admin.example.com`) to
 *   explicitly restrict admin access to specific hostnames.
 * - When `VITE_ADMIN_HOSTS` is unset, any `admin.*` subdomain is allowed.
 * - `localhost` / `127.0.0.1` are allowed in local dev (`import.meta.env.DEV`).
 */
export function isAdminHost(hostnameOverride?: string): boolean {
  const rawHost =
    hostnameOverride ??
    (typeof window !== 'undefined' ? window.location.hostname : '');
  const host = rawHost.trim().toLowerCase();
  if (!host) return false;

  if (import.meta.env.DEV && (host === 'localhost' || host === '127.0.0.1')) {
    return true;
  }

  const configured = String(import.meta.env.VITE_ADMIN_HOSTS ?? '')
    .split(',')
    .map((item: string) => item.trim().toLowerCase())
    .filter(Boolean);

  if (configured.length > 0) {
    return configured.includes(host);
  }

  return host.startsWith('admin.');
}
