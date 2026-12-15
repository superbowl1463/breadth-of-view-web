export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:\/\/|mailto:|tel:|#|\/\/)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (base && (normalizedPath === base || normalizedPath.startsWith(`${base}/`))) {
    return normalizedPath;
  }
  if (normalizedPath === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${normalizedPath}`;
}
