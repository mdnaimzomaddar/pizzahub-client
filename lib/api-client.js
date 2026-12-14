import { authClient } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";
import { getSession } from "better-auth/client";

export async function apiFetch(path, options = {}) {
  const session = await getSession();
  const { data } = await authClient.token();
  const token = data?.token;

  if (!session) {
    throw new Error("Please login first");
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(result.message || "Something went wrong");
  }
  return result;
}