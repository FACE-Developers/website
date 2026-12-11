import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, PinIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-rule" />
            Kanjongo, Rwanda <span className="eyebrow-dot">•</span> Faith in action
          </p>
          <h1 id="hero-title">
            <span className="hero-title-main">Saved to Serve.</span>
            <span className="hero-title-accent">Creating Lasting Impact.</span>
          </h1>
          <p className="hero-identity">
            <strong>FACE</strong> — Faith in Actions by Christ Example
            <span>La Foi en Actions par Christ comme Exemple</span>
          </p>
          <p className="hero-description">
            We help vulnerable children and families build brighter futures
            through education, practical skills, compassionate care, and
            environmentally sustainable action.
          </p>
          <p className="launch-date">
            Officially launched <strong>January 19, 2026</strong>
          </p>
          <blockquote className="hero-verse">
            <p>Let faith be seen in the good we do.</p>
            <cite>James 2:18</cite>
          </blockquote>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Get Involved <ArrowIcon />
            </Link>
            <Link className="text-button" href="/programs">
              See our programs <ArrowIcon />
            </Link>
          </div>
          <p className="hero-location">
            <PinIcon />
            Starting in Kanjongo Sector, Nyamasheke District
          </p>
        </div>

        <figure className="hero-visual">
          <div className="hero-photo">
            <Image
              src="/images/hero-student.jpg"
              alt="A smiling schoolboy in a yellow shirt with his backpack"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className="hero-image"
            />
          </div>
          <figcaption className="photo-credit">
            <span>Every child deserves the chance to learn.</span>
            <a
              href="https://unsplash.com/photos/boy-smiling-LPaeGH0xHgw"
              target="_blank"
              rel="noreferrer"
            >
              Photo by nana o. / Unsplash
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
