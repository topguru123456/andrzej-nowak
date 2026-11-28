import { stack } from "@/lib/services";

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {stack.map((item, index) => (
        <li key={`${item}-${hidden}`} className={index % 2 ? "is-outline" : undefined}>
          {item}
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
