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

export async function getMenuItem(id) {
  try {
    const res = await fetch(`${API_URL}/api/menu/${id}`, { cache: "no-store" });
    if (res.status === 400 || res.status === 404) return null;
    if (!res.ok) throw new Error("Failed");
    return await res.json();
  } catch (error) {
    return undefined; // undefined = server error, null = item নেই
  }
}

export async function getFeaturedItems() {
  try {
    const res = await fetch(`${API_URL}/api/menu/featured`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    return [];
  }
}