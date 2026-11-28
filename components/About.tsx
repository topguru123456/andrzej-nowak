import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { experience } from "@/lib/services";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          id="about-title"
          index="04"
          label="About"
          title={
            <>
              An eye for design, <em>a mind for engineering.</em>
            </>
          }
        />

        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="about-lead">
              I&apos;m Andrzej, a senior full-stack engineer based in Warsaw. For ten years I have built
              for the web, first inside product teams and agencies, and since 2023 independently.
            </p>
            <p>
              I take on work where off-the-shelf solutions aren&apos;t enough: SaaS platforms, AI-powered
              products, payment flows and mobile apps in Flutter for iOS and Android. Commerce is my
              speciality, from custom Shopify themes and apps to headless storefronts. You talk to the
              person who writes the code, from the first call to the launch.
            </p>
            <ul className="about-badges">
              <li>
                <strong>Education</strong>
                <span>Computer Science, Warsaw University of Technology</span>
              </li>
              <li>
                <strong>Languages</strong>
                <span>English · Polish</span>
              </li>
              <li>
                <strong>Works with</strong>
                <span>Founders, brands and creative studios</span>
              </li>
            </ul>
          </Reveal>

          <ol className="timeline">
            {experience.map((item, index) => (
              <Reveal as="li" key={item.org} className={`timeline-item${item.now ? " is-now" : ""}`} delay={index * 0.08}>
                <span className="timeline-years">{item.years}</span>
                <div>
                  <h3>
                    {item.org}
                    {item.role ? <span>{item.role}</span> : null}
                  </h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
