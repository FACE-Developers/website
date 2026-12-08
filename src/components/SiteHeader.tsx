import { ArrowIcon } from "./Icons";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="21.5" />
        <path d="M24 10v27M15 19h18" />
        <path d="M24 37c-1-7-6-11-13-12 1 7 5 11 13 12Zm0-8c2-8 7-12 14-13-1 7-6 12-14 13Z" />
      </svg>
    </span>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#home" aria-label="FACE — Home">
          <BrandMark />
          <span className="brand-copy">
            <strong>FACE</strong>
            <span>Faith in Actions by Christ Example</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link nav-current" href="#home" aria-current="page">Home</a>
          <a className="nav-link" href="#about">About Us</a>
          <a className="nav-link" href="#programs">Programs</a>
          <a className="nav-link" href="#faqs">FAQs</a>
          <a className="nav-link nav-mobile-contact" href="#contact">Contact Us</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get Involved <ArrowIcon diagonal />
        </a>
      </div>
    </header>
  );
}
