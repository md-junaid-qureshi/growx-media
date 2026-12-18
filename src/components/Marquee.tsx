"use client";

const servicesForward = [
  "Websites",
  "Branding",
  "Video editing",
  "Photography",
  "Social media",
  "Meta & Google Ads",
  "SEO",
  "Lead generation",
];

const servicesReversed = [...servicesForward].reverse();

export function Marquee() {
  return (
    <div className="xb" aria-hidden="true">
      {/* Band A */}
      <div className="bd2 a">
        <div className="trk">
          {servicesForward.map((s, idx) => (
            <span key={`a1-${idx}`}>
              {s}
              {idx % 2 === 1 ? "" : <i className="o">{s}</i>}
            </span>
          ))}
        </div>
      </div>

      {/* Band B */}
      <div className="bd2 b">
        <div className="trk">
          {servicesReversed.map((s, idx) => (
            <span key={`b1-${idx}`}>
              {s}
              {idx % 2 === 1 ? "" : <i className="o">{s}</i>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
