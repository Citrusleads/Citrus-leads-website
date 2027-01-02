import type { Metadata } from "next";
import Link from "next/link";
import s from "./card.module.css";

export const metadata: Metadata = {
  title: "Kenneth Mitchell | Citrus Leads",
  description:
    "Digital business card for Kenneth Mitchell, owner of Citrus Leads. Exclusive HVAC leads for independent companies in Orlando and Central Florida.",
  alternates: {
    canonical: "/card",
  },
  openGraph: {
    title: "Kenneth Mitchell | Citrus Leads",
    description:
      "Digital business card for Kenneth Mitchell, owner of Citrus Leads. Exclusive HVAC leads for Orlando and Central Florida.",
    url: "/card",
    type: "profile",
    images: [
      {
        url: "/og.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Citrus Leads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenneth Mitchell | Citrus Leads",
    description:
      "Digital business card for Kenneth Mitchell, owner of Citrus Leads. Exclusive HVAC leads for Orlando and Central Florida.",
    images: ["/og.jpg"],
  },
};

const phoneDisplay = "321-749-0116";
const phoneHref = "tel:+13217490116";
const email = "kenny@citrusleads.com";

export default function CardPage() {
  return (
    <div className={s.page} data-card-page="">
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <main id="main" className={s.main}>
        <Link className={s.brand} href="/">
          <span className={s.mark} aria-hidden="true">
            <svg viewBox="0 0 32 32" width="40" height="40">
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
        </Link>

        <p className={s.kicker}>Owner</p>
        <h1>Kenneth Mitchell</h1>
        <p className={s.tagline}>Exclusive HVAC leads for Orlando and Central Florida.</p>

        <a className={s.save} href="/kenneth-mitchell.vcf">
          Save to contacts
        </a>

        <ul className={s.details}>
          <li>
            <span>Phone</span>
            <a href={phoneHref}>{phoneDisplay}</a>
          </li>
          <li>
            <span>Email</span>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <span>Website</span>
            <Link href="/">citrusleads.com</Link>
          </li>
        </ul>
      </main>
    </div>
  );
}
