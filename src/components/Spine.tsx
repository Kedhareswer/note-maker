export function Spine() {
  const rings = Array.from({ length: 6 });

  return (
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full z-10 flex flex-col justify-evenly py-10 pointer-events-none"
    >
      {rings.map((_, i) => (
        <div key={i} className="relative w-full h-6">
          {/* Left hole */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -left-[18px] w-3.5 h-3.5 rounded-full"
            style={{
              background: "var(--desk-bg)",
              boxShadow: "inset 2px 2px 4px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(255,255,255,0.5)",
            }}
          />
          {/* Ring */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-2 rounded"
            style={{
              background: "var(--ring-metal)",
              boxShadow: "var(--ring-shadow)",
            }}
          />
          {/* Right hole */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -right-[18px] w-3.5 h-3.5 rounded-full"
            style={{
              background: "var(--desk-bg)",
              boxShadow: "inset 2px 2px 4px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(255,255,255,0.5)",
            }}
          />
        </div>
      ))}
    </div>
  );
}
