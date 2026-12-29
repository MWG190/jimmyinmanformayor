import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LocateFixed, MapPin, Search } from "lucide-react";

type Place = [name: string, lat: number, lon: number, kind: string];
type Story = { id: string; short: string; title: string; date: string; role: string; place: string; tags: string[] };
type RecordData = { places: Record<string, Place>; records: Story[]; topics: Record<string, string> };
type Point = { lat: number; lon: number; label: string };

/** Bounds of /photos/covington.svg, the same base map Jimmy's Record uses. */
const MAP = { west: -90.141, east: -90.085, north: 30.502, south: 30.4634 };
const CITY_CENTER = { lat: 30.4755, lon: -90.1009 };
/** Search box for the address lookup: Covington and the area around it. */
const VIEWBOX = "-90.20,30.55,-90.02,30.42";

function miles(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(h));
}

function onMap(lat: number, lon: number) {
  return { x: ((lon - MAP.west) / (MAP.east - MAP.west)) * 100, y: ((MAP.north - lat) / (MAP.north - MAP.south)) * 100 };
}

const inside = ({ x, y }: { x: number; y: number }) => x >= 0 && x <= 100 && y >= 0 && y <= 100;

function distanceLabel(d: number) {
  if (d < 0.1) return "Right here";
  return `${d < 10 ? d.toFixed(1) : Math.round(d)} mi away`;
}

const year = (date: string) => date.slice(0, 4);

/**
 * Look up a typed street or address with OpenStreetMap's free search (no key).
 * The campaign never sees or saves what the visitor types.
 */
async function lookUp(text: string): Promise<Point | null> {
  const queries = /covington|louisiana|\bla\b|704\d\d/i.test(text) ? [text] : [`${text}, Covington, Louisiana`, text];
  for (const q of queries) {
    const params = new URLSearchParams({
      format: "jsonv2",
      limit: "1",
      countrycodes: "us",
      viewbox: VIEWBOX,
      bounded: "1",
      q,
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`lookup failed (${response.status})`);
    const [hit] = (await response.json()) as { lat: string; lon: string }[];
    if (hit) return { lat: Number(hit.lat), lon: Number(hit.lon), label: text };
  }
  return null;
}

export function NearYou() {
  const [data, setData] = useState<RecordData | null>(null);
  const [text, setText] = useState("");
  const [point, setPoint] = useState<Point | null>(null);
  const [busy, setBusy] = useState<"" | "search" | "locate">("");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    fetch("/record/projects.json")
      .then((response) => response.json())
      .then(setData)
      .catch(() => setProblem("Jimmy’s Record didn’t load. Please refresh the page."));
  }, []);

  const spots = useMemo(() => {
    if (!data) return [];
    return Object.entries(data.places)
      .map(([key, [name, lat, lon, kind]]) => ({
        key,
        name,
        kind,
        lat,
        lon,
        stories: data.records.filter((story) => story.place === key).sort((a, b) => b.date.localeCompare(a.date)),
      }))
      .filter((spot) => spot.stories.length);
  }, [data]);

  const nearest = useMemo(() => {
    if (!point) return [];
    return spots
      .map((spot) => ({ ...spot, distance: miles(point, spot) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
  }, [spots, point]);

  const farAway = point ? miles(point, CITY_CENTER) > 6 : false;

  async function onSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    setBusy("search");
    setProblem("");
    try {
      const hit = await lookUp(value);
      if (hit) setPoint(hit);
      else setProblem("We couldn’t find that street. Try adding a house number, or pick a spot from the list below.");
    } catch {
      setProblem("The address lookup isn’t answering right now. Try “Use my location,” or pick a spot from the list below.");
    } finally {
      setBusy("");
    }
  }

  function onLocate() {
    if (!("geolocation" in navigator)) {
      setProblem("This browser can’t share a location. Type your street instead.");
      return;
    }
    setBusy("locate");
    setProblem("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPoint({ lat: position.coords.latitude, lon: position.coords.longitude, label: "your location" });
        setText("");
        setBusy("");
      },
      () => {
        setProblem("We couldn’t get your location. Type your street instead.");
        setBusy("");
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    );
  }

  function pickSpot(key: string) {
    const spot = spots.find((item) => item.key === key);
    if (spot) {
      setPoint({ lat: spot.lat, lon: spot.lon, label: spot.name });
      setProblem("");
    }
  }

  const you = point ? onMap(point.lat, point.lon) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
      <div>
        <form onSubmit={onSearch} className="grid gap-3" aria-label="Find Jimmy’s work near you">
          <label htmlFor="near-street" className="text-sm font-semibold text-navy">
            Your street or address in Covington
          </label>
          <div className="flex gap-2">
            <input
              id="near-street"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="West 15th Avenue, or 400 N. Tyler St."
              autoComplete="street-address"
              enterKeyHint="search"
              className="field min-w-0 flex-1"
            />
            <button type="submit" disabled={busy !== ""} className="btn btn-navy gap-2 px-4 disabled:opacity-60">
              <Search className="size-5" aria-hidden="true" />
              <span className="hidden sm:inline">{busy === "search" ? "Looking…" : "Show me"}</span>
              <span className="sr-only sm:hidden">Show me</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onLocate}
            disabled={busy !== ""}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 disabled:opacity-60"
          >
            <LocateFixed className="size-4" aria-hidden="true" />
            {busy === "locate" ? "Finding you…" : "Use my location"}
          </button>
          <p className="text-xs leading-relaxed text-muted">
            The campaign doesn’t see or save your address. To place it on the map, the street you type is looked up with
            OpenStreetMap’s free search. “Use my location” stays on your device.
          </p>
        </form>

        <div aria-live="polite" className="mt-6">
          {problem ? (
            <p className="border-l-4 border-gold bg-cream px-4 py-3 text-sm font-semibold text-navy">{problem}</p>
          ) : null}

          {point && nearest.length ? (
            <div>
              <h2 className="text-3xl text-navy">
                Closest to {point.label === "your location" ? "you" : point.label}
              </h2>
              {farAway ? (
                <p className="mt-2 text-sm text-muted">
                  That spot looks like it’s outside Covington. Here’s Jimmy’s closest work anyway.
                </p>
              ) : null}
              <ol className="mt-4 grid gap-5">
                {nearest.map((spot, index) => (
                  <li key={spot.key} className="border-t-2 border-gold pt-3">
                    <p className="flex flex-wrap items-baseline gap-x-3 text-sm font-semibold text-gold-deep">
                      <span className="flex size-6 items-center justify-center rounded-full bg-navy text-xs text-paper">
                        {index + 1}
                      </span>
                      <span className="text-base text-navy">{spot.name}</span>
                      <span>{distanceLabel(spot.distance)}</span>
                    </p>
                    <ul className="mt-2 grid gap-3">
                      {spot.stories.map((story) => (
                        <li key={story.id}>
                          <a
                            href={`/record#record=${story.id}`}
                            className="group block border border-line bg-paper p-4 hover:border-navy"
                          >
                            <span className="text-xs font-bold tracking-wider text-muted uppercase">
                              {year(story.date)} · {data?.topics[story.tags[0]] ?? "Record"}
                            </span>
                            <span className="mt-1 block font-display text-xl font-bold text-navy group-hover:underline">
                              {story.title}
                            </span>
                            <span className="mt-1 line-clamp-2 block text-sm leading-relaxed">{story.role}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm">
                Much of Jimmy’s work covers the whole city, like storm prep, police response and the sewer plant.{" "}
                <Link to="/record" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                  Explore all of Jimmy’s Record
                </Link>
                .
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div>
        <div className="relative aspect-[800/640] w-full overflow-hidden border border-line bg-[#e9e9d9]">
          <img src="/photos/covington.svg" alt="" className="absolute inset-0 size-full" aria-hidden="true" />
          {spots.map((spot) => {
            const at = onMap(spot.lat, spot.lon);
            if (!inside(at)) return null;
            const rank = nearest.findIndex((item) => item.key === spot.key);
            return (
              <button
                key={spot.key}
                type="button"
                onClick={() => pickSpot(spot.key)}
                title={spot.name}
                aria-label={`${spot.name}: ${spot.stories.length} ${spot.stories.length === 1 ? "story" : "stories"}`}
                style={{ left: `${at.x}%`, top: `${at.y}%` }}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-paper text-xs font-bold shadow ${
                  rank >= 0 ? "z-10 size-8 bg-navy text-paper" : "size-6 bg-gold text-navy"
                }`}
              >
                {rank >= 0 ? rank + 1 : spot.stories.length}
              </button>
            );
          })}
          {you && inside(you) ? (
            <span
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full text-red-700"
              style={{ left: `${you.x}%`, top: `${you.y}%` }}
            >
              <MapPin className="size-9 fill-red-600 stroke-paper" aria-hidden="true" />
              <span className="sr-only">You</span>
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-xs text-muted">
          Gold pins show how many stories are at each spot. Tap one to see them. Locations are approximate. Base map: U.S.
          Census Bureau, TIGER/Line 2024. Address search © OpenStreetMap contributors.
        </p>

        <div className="mt-6">
          <h3 className="text-sm font-bold tracking-widest text-gold-deep uppercase">Or pick a spot</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {spots.map((spot) => (
              <button
                key={spot.key}
                type="button"
                onClick={() => pickSpot(spot.key)}
                className={`border px-3 py-2 text-sm font-semibold ${
                  point?.label === spot.name ? "border-navy bg-navy text-paper" : "border-line bg-paper text-navy hover:border-navy"
                }`}
              >
                {spot.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
