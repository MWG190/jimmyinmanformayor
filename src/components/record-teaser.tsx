import { Link } from "@tanstack/react-router";

/** Spokes and rings of the photo wheel, as drawn in the v3.3 mockup. */
const spokes: [number, number][] = [
  [165, 25],
  [257.6, 53.1],
  [296, 121],
  [257.6, 188.9],
  [165, 217],
  [72.4, 188.9],
  [34, 121],
  [72.4, 53.1],
];

const icons = {
  safe: "M12 2q4 3 9 3v7q-1 7-9 10-8-3-9-10V5q5 0 9-3ZM8 12l3 3 5-6",
  roads: "M3 21 8 3m13 18L16 3M12 4v3m0 4v3m0 4v3",
  water: "M12 2C8 8 5 10 5 15a7 7 0 0 0 14 0c0-5-3-7-7-13ZM9 15q0 3 3 3",
};

type Spot = { left: string; top: string; photo?: string; position?: string; icon?: keyof typeof icons };

const spots: Spot[] = [
  { left: "50%", top: "10.331%", photo: "graduation.webp" },
  { left: "78.07%", top: "21.949%", photo: "navy-dress.webp" },
  { left: "89.697%", top: "50%", photo: "family-stadium.webp" },
  { left: "78.07%", top: "78.051%", photo: "podium.webp" },
  { left: "50%", top: "89.669%", icon: "safe" },
  { left: "21.93%", top: "78.051%", icon: "roads" },
  { left: "10.303%", top: "50%", icon: "water" },
  { left: "21.93%", top: "21.949%", photo: "hero-trailhead-1800.webp", position: "32% 10%/415%" },
];

/** Homepage link into Jimmy's Record ("Rooted in Covington"). Styles: .ji-tease in styles.css. */
export function RecordTeaser({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Link to="/record" className="ji-tease" aria-label="Explore Jimmy’s Record">
        <div>
          <div className="jt-eyebrow">Jimmy Inman</div>
          <h2 className="jt-title">Rooted in Covington</h2>
          <p className="jt-copy">From the classroom to the council chambers, explore Jimmy’s work by topic, place or year.</p>
          <span className="jt-cta">
            Explore Jimmy’s Record <span aria-hidden="true">→</span>
          </span>
        </div>
        <span className="jt-wheel" aria-hidden="true">
          <svg viewBox="0 0 330 242" fill="none">
            <g stroke="#e1c898" opacity=".8">
              {spokes.map(([x, y]) => (
                <line key={`${x}-${y}`} x1="165" y1="121" x2={x} y2={y} />
              ))}
            </g>
            <ellipse cx="165" cy="121" rx="131" ry="96" stroke="#d1b47e" strokeDasharray="2 4" opacity=".8" />
            <ellipse cx="165" cy="121" rx="90" ry="66" stroke="#d1b47e" opacity=".32" />
          </svg>
          {spots.map((spot) => (
            <span
              key={`${spot.left}-${spot.top}`}
              className="jt-photo"
              style={{
                left: spot.left,
                top: spot.top,
                ...(spot.photo ? { background: `url('/photos/${spot.photo}') ${spot.position ?? "center/cover"}` } : {}),
              }}
            >
              {spot.icon ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icons[spot.icon]} />
                </svg>
              ) : null}
            </span>
          ))}
          <span
            className="jt-photo jt-hub"
            style={{ left: "50%", top: "50%", background: "url('/photos/hero-trailhead-1800.webp') 51% 28%/355%" }}
          />
        </span>
      </Link>
    </div>
  );
}
