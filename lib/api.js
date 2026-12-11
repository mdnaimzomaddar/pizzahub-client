export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getMenuItems(query = "") {
  try {
    const res = await fetch(`${API_URL}/api/menu${query}`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    return [];
  }
}