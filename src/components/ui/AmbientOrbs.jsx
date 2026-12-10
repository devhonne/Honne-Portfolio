// Soft drifting colour orbs fixed behind the page. They give the liquid-glass
// surfaces something colourful to blur and refract.
export default function AmbientOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <span className="ambient-orb" style={{ background: "var(--orb-1)", width: "42vmax", height: "42vmax", top: "-12vmax", left: "-10vmax" }} />
      <span
        className="ambient-orb"
        style={{ background: "var(--orb-2)", width: "38vmax", height: "38vmax", top: "28vh", right: "-14vmax", animationDelay: "-9s" }}
      />
      <span
        className="ambient-orb"
        style={{ background: "var(--orb-3)", width: "30vmax", height: "30vmax", bottom: "-12vmax", left: "22vw", animationDelay: "-17s" }}
      />
    </div>
  );
}
