import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { steps } from "@/lib/services";

export function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead
          id="process-title"
          index="03"
          label="Process"
          title={
            <>
              Four steps. <em>No surprises.</em>
            </>
          }
          intro="You always know what is happening, what comes next and what it costs. I work directly with you, without layers of account managers in between."
        />
        <ol className="steps">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} className="step" delay={index * 0.1}>
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
