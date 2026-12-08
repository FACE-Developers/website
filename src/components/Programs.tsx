import { FamilyIcon, MealIcon, SchoolIcon } from "./Icons";

const programs = [
  {
    number: "01",
    title: "Back to school",
    description:
      "Help vulnerable children get back to class with school-fee support, books, uniforms, and encouragement rooted in faith.",
    icon: SchoolIcon,
  },
  {
    number: "02",
    title: "Meals to learn",
    description:
      "Midday school meals help children from low-income families feel nourished, ready to learn, and supported.",
    icon: MealIcon,
  },
  {
    number: "03",
    title: "Skills for life",
    description:
      "Vocational guidance and goal-setting for young people complement parent engagement around project funding, savings, and income-generating activities.",
    icon: FamilyIcon,
  },
];

export default function Programs() {
  return (
    <section className="programs-section section-space" id="programs" aria-labelledby="programs-title">
      <div className="container">
        <div className="programs-heading">
          <div>
            <p className="section-eyebrow">What we do</p>
            <h2 className="section-title" id="programs-title">
              Practical care. <span>Lasting change.</span>
            </h2>
          </div>
          <p>
            We walk alongside young people, women, and families—building
            confidence, connection, and the skills to shape their own futures
            through education, counseling, and coordinated community support.
          </p>
        </div>
        <div className="program-grid">
          {programs.map(({ number, title, description, icon: Icon }) => (
            <article className="program-card" key={number}>
              <span className="program-number">{number}</span>
              <span className="program-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="program-rule" />
            </article>
          ))}
        </div>
        <div className="programs-footnote">
          <span className="footnote-mark" aria-hidden="true">+</span>
          <p>
            Counseling, faith-rooted growth, healthier relationships, and care
            for the environment are woven through every initiative—with support
            from families and training institutions.
          </p>
        </div>
      </div>
    </section>
  );
}
