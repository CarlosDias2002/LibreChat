import { apiBaseUrl } from 'librechat-data-provider';

/**
 * Local file storage returns root-relative paths (`/images/<user>/<file>`). Under a deployment path
 * prefix the browser resolves them against the origin root, so they need the app base path.
 * Anything else (absolute, `blob:`, `data:`, already prefixed) is returned unchanged.
 */
export function toImageSrc(url: string): string {
  const base = apiBaseUrl();
  return base && url.startsWith('/images/') ? `${base}${url}` : url;
}
