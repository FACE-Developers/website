import Head from "next/head";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import VisionMission from "../components/VisionMission";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us | FACE Rwanda</title>
        <meta name="description" content="Learn about FACE Rwanda's vision, mission, values, and community-led approach." />
      </Head>
      <SiteHeader />
      <main>
        <section className="inner-hero" aria-labelledby="about-page-title">
          <div className="container inner-hero-grid">
            <div>
              <p className="section-eyebrow">About FACE</p>
              <h1 id="about-page-title">Faith becomes visible when hope takes action.</h1>
            </div>
            <p>
              FACE is a Rwandan Christian nonprofit organization serving vulnerable
              children and families in Kanjongo, Nyamasheke, Rwanda. We work
              alongside our community to create opportunities for a brighter future.
            </p>
          </div>
        </section>
        <VisionMission />
      </main>
      <SiteFooter />
    </>
  );
}
