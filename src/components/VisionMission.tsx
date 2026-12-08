import { MissionIcon, VisionIcon } from "./Icons";

export default function VisionMission() {
  return (
    <section className="about-section section-space" id="about" aria-labelledby="about-title">
      <div className="container">
        <p className="section-eyebrow">Vision &amp; mission</p>
        <h2 className="section-title about-title" id="about-title">
          Faith in action, for people who need a way forward.
        </h2>
        <div className="purpose-grid">
          <article className="purpose-item">
            <VisionIcon />
            <h3>Our Vision</h3>
            <p>
              Restore a bright future for vulnerable people through progressive
              and environmentally sustainable actions.
            </p>
          </article>
          <article className="purpose-item">
            <MissionIcon />
            <h3>Our Mission</h3>
            <p>
              Build people’s capacity by growing their knowledge, resources,
              and resilience for economic progress, self-reliance, and climate
              change adaptation.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
