import { Reveal } from "@/components/Reveal";

type SectionHeadProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id: string;
};

export function SectionHead({ index, label, title, intro, id }: SectionHeadProps) {
  return (
    <header className="section-head">
      <Reveal>
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-line" aria-hidden="true" />
          {label}
        </p>
      </Reveal>
      <div className="section-head-row">
        <Reveal delay={0.08}>
          <h2 id={id}>{title}</h2>
        </Reveal>
        {intro ? (
          <Reveal delay={0.16} className="section-intro">
            <p>{intro}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
