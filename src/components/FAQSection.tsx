const questions = [
  {
    question: "Where does FACE work?",
    answer:
      "FACE is starting in Kanjongo Sector, Nyamasheke District, Rwanda, with the potential to expand across Rwanda and other African countries.",
  },
  {
    question: "Who does FACE serve?",
    answer:
      "We focus on vulnerable young people, women and teenage mothers, survivors of family and gender-based violence, people with disabilities, and their families.",
  },
  {
    question: "How does FACE support young people?",
    answer:
      "Early initiatives include school support, midday meals, vocational exposure, goal-setting, counseling, and practical support for families.",
  },
  {
    question: "How can I get involved?",
    answer:
      "Community-selected volunteers and caring partners help bring this work to life. Contact FACE to learn about ways to support the community.",
  },
];

export default function FAQSection() {
  return (
    <section className="faq-section section-space" id="faqs" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro">
          <p className="section-eyebrow">Good to know</p>
          <h2 className="section-title" id="faq-title">
            A few things you might be wondering.
          </h2>
          <p>
            Learn more about where we work, who we serve, and how to be part
            of the journey.
          </p>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
