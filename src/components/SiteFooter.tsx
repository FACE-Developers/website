export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home">
          <strong>FACE</strong>
          <span>Faith in Actions by Christ Example</span>
        </a>
        <p>Faith in action. Hope for tomorrow.</p>
        <div className="footer-links">
          <a href="#about">About Us</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact Us</a>
        </div>
        <span className="footer-languages">Kinyarwanda · Français · English</span>
        <span className="copyright">© 2026 FACE Rwanda</span>
      </div>
    </footer>
  );
}
