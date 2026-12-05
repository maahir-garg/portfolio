import type { Metadata } from "next";
import { DATA } from "@/lib/data";
import { absoluteUrl, ogImage } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

const images = ogImage("contact", "The shortest way in. Contact Maahir Garg.");

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Maahir Garg via email, GitHub, or LinkedIn. Final-year NUS Computer Science student based in Singapore.",
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: {
    title: "Contact · Maahir Garg",
    description: "Email, GitHub, and LinkedIn for Maahir Garg, an NUS student in Singapore.",
    url: absoluteUrl("/contact"),
    type: "website",
    siteName: "Maahir Garg",
    locale: "en_SG",
    images,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact · Maahir Garg",
    description: "Email, GitHub, and LinkedIn for Maahir Garg.",
    images,
  },
};

export default function ContactPage() {
  const emailSubject = encodeURIComponent("[Portfolio] ");
  const mailto = `mailto:${DATA.contact.email}?subject=${emailSubject}`;

  return (
    <div className="container-page pt-6 pb-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <header className="border-b border-[color:var(--color-rule)] pb-10">
        <h1 style={{ fontSize: "var(--step-5)", lineHeight: 1.03 }}>
          <span className="sr-only">Contact Maahir Garg. </span>
          The <em className="italic-serif">shortest</em> way in.
        </h1>
        <p className="mt-6 max-w-2xl text-[color:var(--color-ink-dim)]" style={{ fontSize: "var(--step-1)", lineHeight: 1.6 }}>
          I tried having a contact form here. It made the page heavier and
          the replies worse. Email is better. It carries whatever context
          you want to send with it.
        </p>
      </header>

      <section className="mt-16">
        <a href={mailto} className="group inline-flex flex-wrap items-baseline gap-x-4 max-w-full">
          <span
            className="text-[color:var(--color-ink)] link-underline break-all"
            style={{ fontSize: "clamp(1.6rem, 1rem + 4vw, 3.4rem)", lineHeight: 1.05 }}
          >
            {DATA.contact.email}
          </span>
        </a>
        <p className="mt-4 text-[color:var(--color-ink-dim)]" style={{ fontSize: "var(--step-0)" }}>
          Add whatever context will make the conversation useful.
        </p>
      </section>

      <section className="mt-20 border-t border-[color:var(--color-rule)] pt-10">
        <p className="mb-6 text-[color:var(--color-ink-dim)]" style={{ fontSize: "var(--step-0)" }}>Elsewhere</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex flex-col gap-1"
          >
            <span className="text-[color:var(--color-ink)] group-hover:text-[color:var(--color-mark)]" style={{ fontSize: "var(--step-2)" }}>
              LinkedIn
            </span>
            <span className="mono text-[0.8rem] text-[color:var(--color-ink-dim)]">linkedin.com/in/maahir-garg</span>
          </a>

          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex flex-col gap-1"
          >
            <span className="text-[color:var(--color-ink)] group-hover:text-[color:var(--color-mark)]" style={{ fontSize: "var(--step-2)" }}>
              GitHub
            </span>
            <span className="mono text-[0.8rem] text-[color:var(--color-ink-dim)]">github.com/maahir-garg</span>
          </a>
        </div>
      </section>
    </div>
  );
}
