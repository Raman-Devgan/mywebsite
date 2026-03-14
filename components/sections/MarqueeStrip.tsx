const ITEMS = [
  "VIDEO EDITING",
  "✦",
  "MOTION GRAPHICS",
  "✦",
  "DOCUMENTARY STYLE",
  "✦",
  "COLOR GRADING",
  "✦",
  "VFX COMPOSITING",
  "✦",
  "BRAND FILMS",
  "✦",
];

export function MarqueeStrip() {
  // Duplicate for seamless loop
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-10 bg-[#ff003c] py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`font-display text-[1rem] tracking-[0.15em] px-8 flex-shrink-0 text-[#050505] ${
              item === "✦" ? "opacity-40" : ""
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
