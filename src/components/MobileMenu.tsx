"use client";

export function MobileMenu() {
  return (
    <details className="mobile-menu">
      <summary>Menu</summary>
      <nav aria-label="Mobile">
        <a
          href="#how-it-works"
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          How it works
        </a>
        <a
          href="#why"
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          Why Citrus Leads
        </a>
        <a
          href="#pricing"
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          Pricing
        </a>
        <a
          href="#faq"
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          FAQ
        </a>
        <a href="tel:+13217490116">Call (321) 749-0116</a>
        <a
          href="#consult"
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          Request a Free Market Check
        </a>
      </nav>
    </details>
  );
}
