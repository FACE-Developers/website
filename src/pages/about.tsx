import Head from "next/head";
import Link from "next/link";
import Community from "../components/Community";
import ScriptureBand from "../components/ScriptureBand";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import VisionMission from "../components/VisionMission";
import { ArrowIcon } from "../components/Icons";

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
              children, youth, women, and families through education, practical
              skills, counseling, and environmental care.
            </p>
          </div>
        </section>
        <ScriptureBand />
        <VisionMission />
        <Community />
        <section className="values-section section-space" aria-labelledby="values-title">
          <div className="container">
            <p className="section-eyebrow">What guides us</p>
            <h2 className="section-title" id="values-title">Care with purpose.</h2>
            <div className="values-grid">
              <article><span>01</span><h3>Faith rooted</h3><p>We express Christian love through practical service and accountable partnership.</p></article>
              <article><span>02</span><h3>People focused</h3><p>We listen to families and build solutions around dignity, agency, and lasting hope.</p></article>
              <article><span>03</span><h3>Community led</h3><p>We work alongside local families, leaders, schools, and institutions for shared progress.</p></article>
            </div>
            <Link className="button button-primary inner-page-cta" href="/contact">
              Work with FACE <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
