import { useQuery } from "@tanstack/react-query";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

/** Fetch an OpenDota endpoint through this app's `/api/opendota` proxy. */
export async function fetchFromApi<T>(path: string): Promise<T> {
  const response = await fetch(`/api/opendota/${path}`);

  if (!response.ok) {
    throw new ApiError(`Request failed: ${path}`, response.status);
  }

  return response.json() as Promise<T>;
}

/**
 * React Query wrapper. The query key is the full endpoint path (ids and query
 * string included), so data for one hero/team/match never leaks into another.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useOpenDota<T = any>(path: string, enabled = true) {
  return useQuery<T>({
    queryKey: ["opendota", path],
    queryFn: () => fetchFromApi<T>(path),
    enabled,
  });
}
