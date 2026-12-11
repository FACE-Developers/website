import Head from "next/head";
import type { FormEvent } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const topic = formData.get("topic");
    const message = formData.get("message");

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof topic !== "string" ||
      typeof message !== "string"
    ) {
      return;
    }

    const subject = `FACE Rwanda enquiry: ${topic}`;
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    window.location.href = `mailto:faithinaction@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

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
        <section className="contact-form-section" aria-labelledby="contact-form-title">
          <div className="container contact-form-layout">
            <div className="contact-form-intro">
              <p className="section-eyebrow">Get in touch</p>
              <h2 id="contact-form-title">Send us a message.</h2>
              <p>
                Complete the form and it will open a prefilled email for you to
                review and send to FACE.
              </p>
              <p className="contact-form-location">Nyamasheke, Kanjongo, Rwanda</p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-fields">
                <label>
                  Your name
                  <input autoComplete="name" name="name" required />
                </label>
                <label>
                  Email address
                  <input autoComplete="email" name="email" type="email" required />
                </label>
                <label className="contact-form-wide">
                  What is this about?
                  <select name="topic" defaultValue="" required>
                    <option value="" disabled>Select a topic</option>
                    <option>Partnership</option>
                    <option>Volunteering</option>
                    <option>Supporting a program</option>
                    <option>General question</option>
                  </select>
                </label>
                <label className="contact-form-wide">
                  Message
                  <textarea name="message" rows={6} required />
                </label>
              </div>
              <button className="button button-primary contact-form-submit" type="submit">
                Continue to email
              </button>
              <p className="contact-form-note">
                Your email app will open with the message ready to send. Nothing
                is sent until you confirm it there.
              </p>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
