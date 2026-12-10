import { highlights } from "../../data/site";

export default function Highlights() {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {highlights.map((h) => (
        <div key={h.label} className="liquid-glass flex flex-col justify-between gap-2 rounded-[20px] p-4 sm:p-5">
          <dt className="order-2 text-[0.85rem] leading-snug text-muted">{h.label}</dt>
          <dd className="order-1 font-serif text-4xl leading-none text-accent">{h.value}</dd>
        </div>
      ))}
    </dl>
  );
}
