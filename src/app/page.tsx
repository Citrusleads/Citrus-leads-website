import { Suspense } from "react";
import { io } from "next/cache";
import { InquiryForm } from "@/components/InquiryForm";
import { MobileMenu } from "@/components/MobileMenu";

async function Copyright() {
  await io();
  return <p className="copyright">© {new Date().getFullYear()} Citrus Leads</p>;
}

const faqs = [
  {
    q: "Are leads shared with other HVAC companies?",
    a: "No. Each homeowner request is exclusive to your shop. Citrus Leads never resells a lead to a competitor.",
  },
  {
    q: "Do I have to sign a yearly contract?",
    a: "No. The subscription is month-to-month. There is no 12-month lock-in.",
  },
  {
    q: "Who pays for the ads?",
    a: "You do. You own the ad account and set the budget. Citrus Leads charges a flat monthly management retainer and does not mark up media spend.",
  },
  {
    q: "How fast do leads start?",
    a: "After a free market check and campaign setup, leads begin once ads are live in your area. Timing depends on coverage, budget, and local demand. Kenneth will walk through a realistic start plan on the call.",
  },
  {
    q: "What kinds of leads do you send?",
    a: "Homeowner quote requests for AC repair, maintenance, and replacement in the Central Florida area you claim.",
  },
  {
    q: "Where do the leads show up?",
    a: "They go to your phone and inbox in real time, and they are logged in a shared sheet you can review anytime.",
  },
  {
    q: "Which areas do you cover?",
    a: "Orlando and Central Florida, including Orange, Seminole, Osceola, and Brevard counties.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="32" height="32">
                <circle cx="16" cy="16" r="13" fill="#F97316" />
                <circle cx="16" cy="16" r="9.2" fill="#FDBA74" />
                <path
                  d="M16 6.8v18.4M6.8 16h18.4M9.2 9.2l13.6 13.6M22.8 9.2 9.2 22.8"
                  stroke="#C2410C"
                  strokeWidth="1.2"
                />
                <circle cx="16" cy="16" r="1.8" fill="#9A3412" />
              </svg>
            </span>
            <span>
              <strong>Citrus Leads</strong>
              <em>Orlando · Central Florida</em>
            </span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#how-it-works">How it works</a>
            <a href="#why">Why Citrus Leads</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="header-actions">
            <a className="btn btn-ghost" href="tel:+13217490116">
              (321) 749-0116
            </a>
            <a className="btn btn-primary" href="#consult">
              Request a Free Market Check
            </a>
          </div>
          <MobileMenu />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">For independent HVAC companies</p>
              <h1>Exclusive AC leads, sent straight to your phone.</h1>
              <p className="lede">
                Citrus Leads captures homeowner requests for AC repair, maintenance, and replacement
                across Orlando and Central Florida, then delivers each lead only to your shop by text
                and email. Simple month-to-month subscription. No shared leads.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#consult">
                  Request a Free Market Check
                </a>
                <a className="btn btn-call" href="tel:+13217490116">
                  Book a Quick Call
                </a>
              </div>
              <ul className="hero-points">
                <li>Orange, Seminole, Osceola, and Brevard</li>
                <li>Month-to-month, no long-term contract</li>
                <li>You own the ad account</li>
              </ul>
            </div>
            <aside className="lead-card" aria-label="Example of a delivered lead">
              <div className="lead-card-top">
                <span>Example delivery</span>
                <span className="live-dot">Real time</span>
              </div>
              <p className="lead-kicker">Homeowner quote request</p>
              <h2>AC not cooling upstairs</h2>
              <dl>
                <div>
                  <dt>Job type</dt>
                  <dd>Repair</dd>
                </div>
                <div>
                  <dt>Area</dt>
                  <dd>Orlando, Orange County</dd>
                </div>
                <div>
                  <dt>Sent to</dt>
                  <dd>Your phone and inbox</dd>
                </div>
              </dl>
              <p className="lead-note">
                Illustrative example of how a lead arrives. Exclusive to one shop. Logged in your
                shared sheet.
              </p>
            </aside>
          </div>
        </section>

        <section className="trust-strip">
          <div className="wrap trust-row">
            <p>Exclusive leads</p>
            <p>Month-to-month</p>
            <p>No ad-spend markup</p>
            <p>Built for Central Florida HVAC</p>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">How it works</p>
              <h2>Three steps from open area to live leads.</h2>
            </div>
            <ol className="steps">
              <li>
                <span>01</span>
                <h3>Claim your Central Florida service area</h3>
                <p>
                  Tell Kenneth which counties and cities you cover. He checks whether that area is open
                  for an exclusive HVAC partner.
                </p>
              </li>
              <li>
                <span>02</span>
                <h3>We run targeted local campaigns</h3>
                <p>
                  Citrus Leads advertises to homeowners looking for AC help in your area and captures
                  quote requests for repair, maintenance, and replacement.
                </p>
              </li>
              <li>
                <span>03</span>
                <h3>Leads go straight to you</h3>
                <p>
                  Each request arrives in real time by text and email, and it is logged in a shared
                  sheet so your team can follow up fast.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section section-sand" id="why">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Why HVAC owners choose Citrus Leads</p>
              <h2>Built for shops that want clean leads and a clear bill.</h2>
            </div>
            <div className="feature-grid">
              <article>
                <h3>Exclusive leads</h3>
                <p>
                  A homeowner request goes to one company. It is never resold to a competitor down
                  the road.
                </p>
              </article>
              <article>
                <h3>Month-to-month flexibility</h3>
                <p>
                  Stay because the work is coming in. There is no 12-month lock-in and no long-term
                  contract.
                </p>
              </article>
              <article>
                <h3>Transparent ad spend</h3>
                <p>
                  You own your ad account and control the budget. Citrus Leads does not mark up
                  media.
                </p>
              </article>
              <article>
                <h3>Built for Central Florida demand</h3>
                <p>
                  Campaigns follow local HVAC demand across Orange, Seminole, Osceola, and Brevard
                  counties.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="wrap pricing-grid">
            <div>
              <p className="eyebrow">Simple pricing</p>
              <h2>A flat monthly retainer, plus the ad budget you control.</h2>
              <p className="lede">
                Citrus Leads is a month-to-month subscription. Pricing depends on your service area
                and lead goal, so Kenneth quotes it after a free market check.
              </p>
              <a className="btn btn-primary" href="#consult">
                Get Custom Area Pricing
              </a>
            </div>
            <div className="price-card">
              <p className="price-label">Month-to-month engagement</p>
              <ul>
                <li>
                  <strong>Management retainer</strong>
                  <span>Flat monthly fee for campaign setup, optimization, lead delivery, and reporting.</span>
                </li>
                <li>
                  <strong>Client-controlled ad budget</strong>
                  <span>You own the ad account and pay media directly. No markup.</span>
                </li>
                <li>
                  <strong>No long-term contract</strong>
                  <span>Pause or cancel without a yearly commitment.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-navy" id="consult">
          <div className="wrap consult-grid">
            <div>
              <p className="eyebrow eyebrow-light">Free market check</p>
              <h2>Tell Kenneth where you work and how many leads you want.</h2>
              <p className="lede lede-light">
                Share your shop details and he will follow up with area availability and custom
                pricing. Prefer to talk now? Call{" "}
                <a href="tel:+13217490116">(321) 749-0116</a> or email{" "}
                <a href="mailto:kenny@citrusleads.com">kenny@citrusleads.com</a>.
              </p>
              <div className="founder-card">
                <p className="founder-name">Kenneth Mitchell</p>
                <p>Founder, Citrus Leads</p>
                <p>Orlando & Central Florida</p>
              </div>
            </div>
            <InquiryForm />
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap faq-wrap">
            <div className="section-head">
              <p className="eyebrow">FAQ</p>
              <h2>Straight answers for HVAC owners.</h2>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">Citrus Leads</p>
            <p>Orlando / Central Florida</p>
          </div>
          <div>
            <a href="mailto:kenny@citrusleads.com">kenny@citrusleads.com</a>
            <a href="tel:+13217490116">(321) 749-0116</a>
          </div>
          <Suspense fallback={<p className="copyright">© Citrus Leads</p>}>
            <Copyright />
          </Suspense>
        </div>
      </footer>

      <div className="mobile-bar">
        <a className="btn btn-call" href="tel:+13217490116">
          Call Kenneth
        </a>
        <a className="btn btn-primary" href="#consult">
          Market Check
        </a>
      </div>
    </>
  );
}
