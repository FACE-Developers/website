import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="footer-brand" href="/">
          <img className="footer-logo" src="/images/Horizontal__FACE LOGO_page-0001.jpg" alt="FACE — Faith in Actions by Christ Example" />
        </Link>
        <p>Faith in action. Hope for tomorrow.</p>
        <div className="footer-links">
          <Link href="/about">About Us</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <span className="footer-languages">Kinyarwanda · Français · English</span>
        <span className="copyright">© 2027 FACE Impact</span>
      </div>
    </footer>
  );
}
