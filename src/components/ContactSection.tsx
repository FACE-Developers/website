import Link from "next/link";
import { ArrowIcon, PinIcon } from "./Icons";

const contactItems = [
  ["Website", "Coming soon"],
  ["Telephone", "Coming soon"],
  ["Social media", "Coming soon"],
  ["Email address", "Coming soon"],
];

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="section-eyebrow section-eyebrow-light">Be part of the change</p>
            <h2 id="contact-title">Let’s make hope practical.</h2>
            <p>
              Protect vulnerable children and youth, build caring households,
              and safeguard the environment—together, with faith and hope.
            </p>
            <Link className="button button-light" href="/contact">
              Get in touch <ArrowIcon diagonal />
            </Link>
          </div>
          <div className="contact-decoration" aria-hidden="true">
            <svg viewBox="0 0 220 220" fill="none">
              <circle cx="110" cy="110" r="101" />
              <circle cx="110" cy="110" r="72" />
              <path d="M110 174V99m0 36c-36 0-54-20-54-54 36 0 54 20 54 54Zm0-21c0-34 18-54 54-54 0 34-18 54-54 54Z" />
            </svg>
            <span>Grow good, together.</span>
          </div>
        </div>

        <div className="contact-details" id="contact-details">
          <div className="contact-location">
            <PinIcon />
            <span>
              <small>Our home</small>
              <strong>Nyamasheke, Kanjongo, Rwanda</strong>
            </span>
          </div>
          <div className="contact-items">
            {contactItems.map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
