const base = process.env.NEXT_PUBLIC_BACKEND_URL || "https://estelle-backend.onrender.com/api/v1";
let token: string | null = null;
export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}
export type Account = { _id: string; firstName: string; lastName: string; email: string };
export async function api<T>(path: string, init: RequestInit = {}, authenticated = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (authenticated && token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${base}${path}`, { ...init, headers, credentials: "include" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(data.message || "Unable to connect. Please try again.", response.status);
  return data as T;
}
export async function login(email: string, password: string) {
  const result = await api<{accessToken: string; user: Account}>("/auth/login", {method: "POST", body: JSON.stringify({email, password})});
  token = result.accessToken;
  return result.user;
}
export async function session() {
  const result = await api<{accessToken: string; user: Account}>("/auth/refresh-token");
  token = result.accessToken;
  return result.user;
}
export function setAccount(_user: Account) {}
export async function logout() {
  await api("/auth/logout", { method: "POST" });
  token = null;
}
