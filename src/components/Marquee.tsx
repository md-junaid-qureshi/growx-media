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

function MarqueeSet({ items, prefix }: { items: string[]; prefix: string }) {
  return (
    <div className="trk-set">
      {items.map((s, idx) => (
        <span key={`${prefix}-${idx}`}>
          {s}
          {idx % 2 === 1 ? "" : <i className="o">{s}</i>}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="xb" aria-hidden="true">
      {/* Band A: glides left */}
      <div className="bd2 a">
        <div className="trk trk-left">
          <MarqueeSet items={servicesForward} prefix="a1" />
          <MarqueeSet items={servicesForward} prefix="a2" />
        </div>
      </div>

      {/* Band B: glides right */}
      <div className="bd2 b">
        <div className="trk trk-right">
          <MarqueeSet items={servicesReversed} prefix="b1" />
          <MarqueeSet items={servicesReversed} prefix="b2" />
        </div>
      </div>
    </div>
  );
}
