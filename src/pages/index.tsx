import Head from "next/head";
import Community from "../components/Community";
import ContactSection from "../components/ContactSection";
import FAQSection from "../components/FAQSection";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import ScriptureBand from "../components/ScriptureBand";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import VisionMission from "../components/VisionMission";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>FACE Rwanda | Faith in Actions by Christ Example</title>
        <meta
          name="description"
          content="FACE puts Christian faith into action, helping vulnerable people build brighter futures through education, community empowerment, and care for the environment."
        />
        <meta name="theme-color" content="#e7f0eb" />
      </Head>
      <SiteHeader />
      <main>
        <Hero />
        <ScriptureBand />
        <VisionMission />
        <Programs />
        <Community />
        <FAQSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
