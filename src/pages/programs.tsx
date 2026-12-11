import Head from "next/head";
import Link from "next/link";
import Programs from "../components/Programs";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function ProgramsPage() {
  return (
    <>
      <Head><title>Programs | FACE Rwanda</title></Head>
      <SiteHeader />
      <main>
        <section className="inner-hero" aria-labelledby="programs-page-title">
          <div className="container inner-hero-grid">
            <div><p className="section-eyebrow">Our programs</p><h1 id="programs-page-title">Practical care for lasting change.</h1></div>
            <p>Our programs are growing with the needs of the community. Explore what we are building now.</p>
          </div>
        </section>
        <Programs />
        <section className="upcoming-strip">
          <div className="container"><p><span>Upcoming</span> Expanded livelihood, counseling, and environmental initiatives.</p><Link href="/contact">Ask about partnerships</Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
