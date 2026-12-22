const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

let cachedToken: string | null = null;
let tokenFetchedAt = 0;

async function getAuthToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (cachedToken && Date.now() - tokenFetchedAt < 10 * 60 * 1000) {
    return cachedToken;
  }
  try {
    const res = await fetch("/api/token", { credentials: "include" });
    if (!res.ok) {
      cachedToken = null;
      return null;
    }
    const data = await res.json();
    cachedToken = data.token || null;
    tokenFetchedAt = Date.now();
    return cachedToken;
  } catch {
    return null;
  }
}

export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${API_URL}${endpoint}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (!headers["Authorization"] && !headers["authorization"]) {
    const token = await getAuthToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) {
      cachedToken = null;
    }
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}
