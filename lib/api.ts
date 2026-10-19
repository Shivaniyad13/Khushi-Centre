const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

export function apiUrl(path: string): string {
  const normalizedPath = path.replace(/^\/+/, "");
  return apiBaseUrl
    ? `${apiBaseUrl}/${normalizedPath}`
    : `/backend/${normalizedPath}`;
}
