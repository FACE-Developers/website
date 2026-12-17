import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowIcon } from "./Icons";

export default function SiteHeader() {
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="FACE — Home">
          <img className="brand-logo" src="/images/Horizontal__FACE LOGO_page-0001.png" alt="FACE Logo" />
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link className={`nav-link${router.pathname === "/" ? " nav-current" : ""}`} href="/" aria-current={router.pathname === "/" ? "page" : undefined}>Home</Link>
          <Link className={`nav-link${isActive("/about") ? " nav-current" : ""}`} href="/about" aria-current={isActive("/about") ? "page" : undefined}>About Us</Link>
          <Link className={`nav-link${isActive("/programs") ? " nav-current" : ""}`} href="/programs" aria-current={isActive("/programs") ? "page" : undefined}>Programs</Link>
          <Link className={`nav-link nav-mobile-contact${isActive("/contact") ? " nav-current" : ""}`} href="/contact" aria-current={isActive("/contact") ? "page" : undefined}>Contact Us</Link>
        </nav>

        <Link className="header-cta" href="/contact">
          Get Involved <ArrowIcon diagonal />
        </Link>
      </div>
    </header>
  );
}
