import Head from "next/head";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Us | FACE Rwanda</title>
        <meta name="description" content="Connect with FACE Rwanda in Nyamasheke, Rwanda." />
      </Head>
      <SiteHeader />
      <main>
        <section className="inner-hero contact-inner-hero" aria-labelledby="contact-page-title">
          <div className="container inner-hero-grid">
            <div>
              <p className="section-eyebrow">Contact us</p>
              <h1 id="contact-page-title">Let’s grow good together.</h1>
            </div>
            <p>
              Whether you want to partner, volunteer, support a program, or learn
              more about FACE, we would be glad to hear from you.
            </p>
          </div>
        </section>
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
