/** Scrolling marquee divider (14STROKE16-style). Decorative. */
export default function Marquee({ items }: { items: string[] }) {
  // Duplicate the list so the -50% translate animation loops seamlessly.
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
