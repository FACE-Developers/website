import Link from "next/link";
import { useRouter } from "next/router";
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
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="FACE — Home">
          <BrandMark />
          <span className="brand-copy">
            <strong>FACE</strong>
            <span>Faith in Actions by Christ Example</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link className={`nav-link${router.pathname === "/" ? " nav-current" : ""}`} href="/" aria-current={router.pathname === "/" ? "page" : undefined}>Home</Link>
          <Link className={`nav-link${isActive("/about") ? " nav-current" : ""}`} href="/about" aria-current={isActive("/about") ? "page" : undefined}>About Us</Link>
          <Link className={`nav-link${isActive("/programs") ? " nav-current" : ""}`} href="/programs" aria-current={isActive("/programs") ? "page" : undefined}>Programs</Link>
          <Link className={`nav-link${isActive("/faqs") ? " nav-current" : ""}`} href="/faqs" aria-current={isActive("/faqs") ? "page" : undefined}>FAQs</Link>
          <Link className={`nav-link nav-mobile-contact${isActive("/contact") ? " nav-current" : ""}`} href="/contact" aria-current={isActive("/contact") ? "page" : undefined}>Contact Us</Link>
        </nav>

        <Link className="header-cta" href="/contact">
          Get Involved <ArrowIcon diagonal />
        </Link>
      </div>
    </header>
  );
}
