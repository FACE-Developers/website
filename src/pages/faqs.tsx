import Head from "next/head";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function FAQsPage() {
  return (
    <>
      <Head><title>FAQs | FACE Rwanda</title></Head>
      <SiteHeader />
      <main>
        <section className="inner-hero" aria-labelledby="faqs-page-title">
          <div className="container inner-hero-grid">
            <div><p className="section-eyebrow">FAQs</p><h1 id="faqs-page-title">Answers about our work.</h1></div>
            <p>We’ve gathered answers to common questions about FACE, the communities we serve, and ways to get involved.</p>
          </div>
        </section>
        <section className="simple-page-section">
          <div className="container">
            <p>Visit the FAQ section on our home page for answers about our work and community.</p>
            <Link className="inline-link" href="/#faqs">Read frequently asked questions</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
