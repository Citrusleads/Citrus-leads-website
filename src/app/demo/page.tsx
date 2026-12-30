import Link from "next/link";
import type { Metadata } from "next";
import { DemoForm } from "./DemoForm";
import s from "./demo.module.css";

export const metadata: Metadata = {
  title: "Copper Heron Air & Heat | Sample HVAC Demo by Citrus Leads",
  description:
    "A sample HVAC landing page by Citrus Leads for Copper Heron Air & Heat, a fictional Orlando company.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Copper Heron Air & Heat | Sample Demo by Citrus Leads",
    description: "Sample landing page for a fictional Orlando HVAC company.",
  },
};

const phoneHref = "tel:+14075550148";

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 11a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

const services = [
  {
    id: "ac-repair",
    title: "AC repair",
    text: "Warm air, strange noises, leaks, or a system that won't turn on. We find the problem and explain your repair options.",
    icon: "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4",
  },
  {
    id: "ac-replacement",
    title: "AC replacement",
    text: "Compare replacement options for an aging or inefficient system, with recommendations sized for your home.",
    icon: "M3 4h18v16H3zM7 8h10M7 12h10M7 16h6",
  },
  {
    id: "heating",
    title: "Heating service",
    text: "Get your heat pump or furnace working again, from diagnosing heating problems to replacing an older unit.",
    icon: "M12 22c4.4 0 7-3.2 7-7.2 0-4.4-3.7-7.2-5.4-12.8-1 4.2-3.5 5.7-5.5 8.1C6.8 11.7 5 13 5 15.3 5 19.3 7.9 22 12 22ZM12 18c-1.7 0-2.6-1.3-2.4-2.8.3-1.8 2.4-3 2.8-4.7 1.5 2 2.6 3.2 2.5 4.8-.1 1.6-1.2 2.7-2.9 2.7Z",
  },
  {
    id: "maintenance",
    title: "HVAC maintenance",
    text: "Seasonal checkups for your cooling and heating equipment help catch small issues before they become bigger problems.",
    icon: "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18a2.1 2.1 0 0 0 3 3l5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z",
  },
];

export default function DemoPage() {
  return (
    <div className={s.page}>
      <div className={s.banner}>
        <strong>Sample demo by Citrus Leads</strong>
        <span>Copper Heron Air &amp; Heat is a fictional company. No real services are offered here.</span>
      </div>

      <header className={s.header}>
        <div className={s.container + " " + s.headerInner}>
          <a className={s.brand} href="#demo-top">
            <span className={s.logo} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 15 16 5l12 10v12H4z" />
                <path d="M9 17h10c4 0 4-5 1-5M9 22h13c4 0 4 4 1 4M20 17h4" />
              </svg>
            </span>
            <span>Copper Heron<small>Air &amp; Heat</small></span>
          </a>
          <a className={s.headerCall} href={phoneHref}>
            <PhoneIcon />
            <span><small>Call for service</small>(407) 555-0148</span>
          </a>
        </div>
      </header>

      <main id="demo-top">
        <section className={s.hero}>
          <div className={s.container + " " + s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>Orlando home heating &amp; cooling</p>
              <h1>AC trouble? Let&apos;s get your home comfortable again.</h1>
              <p className={s.intro}>
                AC repair, system replacement, and heating service for Orlando homes.
                Know your options before any work begins.
              </p>
              <div className={s.actions}>
                <a className={s.call} href={phoneHref}><PhoneIcon /> Call (407) 555-0148</a>
                <a className={s.heroLink} href="#request">Request service below <span aria-hidden="true">↓</span></a>
              </div>
              <p className={s.phoneNote}>Demo phone number. This number is not connected to a service team.</p>
              <ul className={s.checks}>
                <li>Written estimates before work</li>
                <li>Residential heating and cooling</li>
                <li>Serving Orlando and Winter Park</li>
              </ul>
            </div>
            <div className={s.formCard} id="request" aria-labelledby="request-title">
              <DemoForm />
            </div>
          </div>
        </section>

        <div className={s.strip}>
          <div className={s.container + " " + s.stripInner}>
            <span>Cooling repair</span><span>New AC systems</span><span>Heating service</span><span>Seasonal maintenance</span>
          </div>
        </div>

        <section className={s.section} id="services">
          <div className={s.container}>
            <div className={s.sectionHead}>
              <p className={s.kicker}>Our services</p>
              <h2>Help with every part of home comfort</h2>
              <p>From a sudden cooling problem to planning a new system, start with a simple conversation.</p>
            </div>
            <div className={s.services}>
              {services.map((item) => (
                <article key={item.id} id={item.id} className={s.service}>
                  <span className={s.icon}>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={item.icon} />
                    </svg>
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href="#request" aria-label={"Request " + item.title}>Request service <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section + " " + s.why} id="why-us">
          <div className={s.container}>
            <div className={s.sectionHead}>
              <p className={s.kicker}>Why choose us</p>
              <h2>Clear answers. Comfort at home.</h2>
            </div>
            <div className={s.reasons}>
              <article><span>01</span><h3>Straight explanations</h3><p>We explain what&apos;s wrong in plain language and walk you through the choices.</p></article>
              <article><span>02</span><h3>Approval comes first</h3><p>You get a written estimate, and work starts only after you approve it.</p></article>
              <article><span>03</span><h3>Respect for your home</h3><p>We take care of your space and clean up the work area before leaving.</p></article>
            </div>
          </div>
        </section>

        <section className={s.section} id="service-area">
          <div className={s.container + " " + s.area}>
            <div>
              <p className={s.kicker}>Service area</p>
              <h2>Serving Orlando and nearby Winter Park</h2>
              <p>This sample service area covers these residential ZIP codes.</p>
            </div>
            <ul className={s.zips}>
              <li><strong>Orlando</strong><span>32801, 32803, 32804, 32806, 32829</span></li>
              <li><strong>Winter Park</strong><span>32789</span></li>
            </ul>
          </div>
        </section>

        <section className={s.section + " " + s.reviews} id="reviews">
          <div className={s.container}>
            <div className={s.sectionHead}>
              <p className={s.kicker}>Sample reviews</p>
              <h2>What homeowners could say</h2>
              <p>These reviews are fictional examples written for this demo, not feedback from real customers.</p>
            </div>
            <div className={s.reviewGrid}>
              <figure>
                <figcaption>Sample review</figcaption>
                <blockquote>“The technician explained why our AC was blowing warm air and showed us the estimate before starting.”</blockquote>
                <p>Example homeowner · AC repair</p>
              </figure>
              <figure>
                <figcaption>Sample review</figcaption>
                <blockquote>“We compared two replacement options and never felt rushed. The team left everything tidy.”</blockquote>
                <p>Example homeowner · AC replacement</p>
              </figure>
              <figure>
                <figcaption>Sample review</figcaption>
                <blockquote>“Requesting service was easy, and the heating problem was explained in a way I could understand.”</blockquote>
                <p>Example homeowner · Heating service</p>
              </figure>
            </div>
          </div>
        </section>

        <section className={s.closing}>
          <div className={s.container + " " + s.closingInner}>
            <div>
              <h2>Ready to get comfortable?</h2>
              <p>Call or request service for heating or cooling.</p>
            </div>
            <div className={s.actions}>
              <a className={s.call} href={phoneHref}><PhoneIcon /> Call (407) 555-0148</a>
              <a className={s.closingLink} href="#request">Request service</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.container}>
          <p><strong>Sample demo by Citrus Leads.</strong> Copper Heron Air &amp; Heat, its services, phone number, and reviews are fictional.</p>
          <Link href="/">Visit Citrus Leads</Link>
        </div>
      </footer>

      <div className={s.mobileBar}>
        <a className={s.call} href={phoneHref}><PhoneIcon /> Call now</a>
        <a className={s.mobileRequest} href="#request">Request service</a>
      </div>
    </div>
  );
}
