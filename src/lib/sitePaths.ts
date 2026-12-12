const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function appPath(path = '/') {
  if (!path.startsWith('/')) return path;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath === '/') return import.meta.env.BASE_URL;
  return `${basePath}${normalizedPath}`;
}

export function assetPath(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function currentAppPath(pathname: string) {
  if (basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))) {
    return pathname.slice(basePath.length) || '/';
  }
  return pathname || '/';
}
