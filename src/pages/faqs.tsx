import Head from "next/head";
import FAQSection from "../components/FAQSection";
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
            <p>Find the essentials about FACE, the communities we serve, and how to get involved.</p>
          </div>
        </section>
        <FAQSection />
      </main>
      <SiteFooter />
    </>
  );
}
