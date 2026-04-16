import React from "react";

/**
 * Full-page home backdrop: one base color edge-to-edge (no bottom “band”),
 * soft light from the top only, plus subtle wood grain.
 */
const HomeBackground = () => (
  <div
    className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    aria-hidden
  >
    <div className="absolute inset-0 bg-[#0a0612]" />
    <div
      className="absolute inset-x-0 top-0 h-[min(90vh,1280px)] bg-gradient-to-b from-violet-950/40 via-stone-950/20 to-transparent"
      aria-hidden
    />
    {/* Stage floor — soft pool of light (same palette, no new hues) */}
    <div
      className="absolute inset-x-0 bottom-0 h-[min(70vh,900px)] bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(139,92,246,0.14),transparent_65%)]"
      aria-hidden
    />
    <div className="absolute inset-0 bg-wood-texture opacity-[0.05]" />
  </div>
);

export default HomeBackground;
