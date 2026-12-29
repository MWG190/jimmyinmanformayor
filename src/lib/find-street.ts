import { createServerFn } from "@tanstack/react-start";

export type StreetHit = { lat: number; lon: number } | null;

/** Covington and the area around it: lookups outside this box are ignored. */
const AREA = { west: -90.2, east: -90.02, south: 30.42, north: 30.55 };
const inArea = (lat: number, lon: number) => lat >= AREA.south && lat <= AREA.north && lon >= AREA.west && lon <= AREA.east;

async function getJson(url: string, headers: Record<string, string> = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(url, { headers: { Accept: "application/json", ...headers }, signal: controller.signal });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** U.S. Census Bureau geocoder: free, no key, best with a house number. */
async function census(address: string): Promise<StreetHit> {
  const params = new URLSearchParams({ address, benchmark: "Public_AR_Current", format: "json" });
  const json = await getJson(`https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?${params}`);
  const match = json?.result?.addressMatches?.[0]?.coordinates;
  if (!match) return null;
  const hit = { lat: Number(match.y), lon: Number(match.x) };
  return inArea(hit.lat, hit.lon) ? hit : null;
}

/** OpenStreetMap search: finds a street by name alone. */
async function openStreetMap(q: string): Promise<StreetHit> {
  const params = new URLSearchParams({
    format: "jsonv2",
    limit: "1",
    countrycodes: "us",
    viewbox: `${AREA.west},${AREA.north},${AREA.east},${AREA.south}`,
    bounded: "1",
    q,
  });
  const json = await getJson(`https://nominatim.openstreetmap.org/search?${params}`, {
    "User-Agent": "JimmyInmanForMayor-site/1.0 (+https://jimmyinmanformayor.com)",
    Referer: "https://jimmyinmanformayor.com/near-you",
  });
  const first = Array.isArray(json) ? json[0] : null;
  return first ? { lat: Number(first.lat), lon: Number(first.lon) } : null;
}

/**
 * Turn a typed Covington street or address into map coordinates for the
 * "What's Jimmy done near you" page. Nothing is stored or logged.
 */
export const findStreet = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const text = input && typeof input === "object" && "text" in input ? String((input as { text: unknown }).text) : "";
    return { text: text.replace(/\s+/g, " ").trim().slice(0, 200) };
  })
  .handler(async ({ data }): Promise<StreetHit> => {
    const text = data.text;
    if (text.length < 3) return null;
    const local = /covington|louisiana|\bla\b|704\d\d/i.test(text) ? text : `${text}, Covington, LA`;
    if (/^\d+\s/.test(text)) {
      const hit = await census(local);
      if (hit) return hit;
    }
    return (await openStreetMap(local)) ?? (local === text ? null : await openStreetMap(text));
  });
