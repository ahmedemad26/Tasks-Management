export function epicsHref(pathname: string, searchTerm: string, page = 1) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("q", searchTerm);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}