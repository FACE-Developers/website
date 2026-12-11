import Link from "next/link";
import { ArrowIcon, CheckIcon, PinIcon } from "./Icons";

const people = [
  "Vulnerable youth",
  "Women and teenage mothers",
  "Survivors of family and gender-based violence",
  "People with disabilities",
];

export default function Community() {
  return (
    <section className="community-section section-space" aria-labelledby="community-title">
      <div className="container community-grid">
        <div className="community-copy">
          <p className="section-eyebrow">Rooted in community</p>
          <h2 className="section-title" id="community-title">
            Starting local. <span>Growing together.</span>
          </h2>
          <p className="community-description">
            FACE begins in Kanjongo Sector, Nyamasheke District, serving rural
            and urban communities in Rwanda—with the potential to expand across
            Rwanda and other African countries.
          </p>
          <h3>Walking alongside</h3>
          <ul className="people-list">
            {people.map((person) => (
              <li key={person}>
                <CheckIcon />
                {person}
              </li>
            ))}
          </ul>
          <p className="volunteer-note">
            Community-selected volunteers serve with integrity, compassion,
            and hope.
          </p>
          <Link className="inline-link" href="/about">
            Learn more about FACE <ArrowIcon diagonal />
          </Link>
        </div>

        <aside className="location-card" aria-label="Where we work">
          <div className="location-map" aria-hidden="true">
            <span className="map-ring map-ring-one" />
            <span className="map-ring map-ring-two" />
            <svg viewBox="0 0 180 220" fill="none">
              <path
                d="m75 8 25 8 17 20 23 11 8 23 19 17-8 26 6 22-18 19-9 28-23 7-12 21-26-8-22 8-14-20-24-9 2-27-13-20 12-24-7-23 16-18 2-25 22-4 12-21 22 5Z"
                fill="#d7e8d9"
                stroke="#548367"
                strokeWidth="2"
              />
              <path
                d="m42 145 38-24 33 12 39-33"
                stroke="#608b6d"
                strokeWidth="2"
                strokeDasharray="4 5"
              />
              <circle cx="114" cy="133" r="9" fill="#fff" stroke="#28694f" strokeWidth="4" />
              <circle cx="114" cy="133" r="3" fill="#28694f" />
            </svg>
          </div>
          <div className="location-label">
            <PinIcon />
            <span>
              <strong>Kanjongo Sector</strong>
              <small>Nyamasheke District, Rwanda</small>
            </span>
          </div>
          <span className="location-caption">Our first steps, together.</span>
        </aside>
      </div>
    </section>
  );
}
