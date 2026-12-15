import { useEffect, useState, ReactNode } from "react";
import Head from "next/head";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { Button, Instagram } from "./Shared";
import { restaurant as r, photo } from "../data/restaurant";
const nav = [
  ["Home", "/"],
  ["Menu", "/menu/"],
  ["Food Categories", "/food-categories/"],
  ["About", "/about/"],
  ["Blog", "/blog/"],
];
const links = [
  ["Contact Us", "/contact-us/"],
  ["Terms & Conditions", "/terms-conditions/"],
  ["Privacy Policy", "/privacy-policy/"],
  ["Style Guide", "/style-guide/"],
  ["Food Menu PDF", r.menuPDF],
];
function Header({ path }: { path: string }) {
  const [show, set] = useState(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  return (
    <header
      className={
        links.slice(1, 4).some((x) => x[1] === path) || path === "/404/"
          ? "utilityHeader"
          : "siteHeader"
      }
    >
      <div className="wrap navBar">
        <a href="/" aria-label="ZYXX home" className="logo">
          <img src="/brand/logo.svg" alt="ZYXX Kitchen & Bar" />
        </a>
        <i />
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={show ? "shown" : ""}
        >
          {nav
            .filter(
              (_, i) =>
                i !== 2 ||
                !(
                  links.slice(1, 4).some((x) => x[1] === path) ||
                  path === "/404/"
                ),
            )
            .map(([name, url]) => (
              <a
                href={url}
                key={url}
                aria-current={url === path ? "page" : undefined}
              >
                {name}
              </a>
            ))}
          <Button href="/contact-us/" variant="light" small>
            Contact Us
          </Button>
        </nav>
        <Button href="/contact-us/" small variant="light">
          Contact Us
        </Button>
        <button
          className="toggle"
          aria-label={show ? "Close menu" : "Open menu"}
          aria-expanded={show}
          aria-controls="navigation"
          onClick={() => set(!show)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
function CTA() {
  const [draft, set] = useState("");
  return (
    <section className="section pattern signup">
      <div className="wrap">
        <div data-reveal className="signupInner">
          <div className="photoStack" aria-hidden>
            {["bar", "pizza", "chef"].map((k) => (
              <img src={photo(k)} key={k} alt="" loading="lazy" />
            ))}
          </div>
          <div>
            <span>Eat. Drink. Celebrate. Repeat.</span>
            <h2>Sign Up for ZYXX Updates</h2>
            <p>
              Stay in touch with our kitchen and bar. Request updates about
              food, drinks, music and celebrations in Sector 67, Gurgaon.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const a = new FormData(e.currentTarget).get("email");
                const url =
                  "mailto:" +
                  r.email +
                  "?subject=ZYXX%20updates&body=" +
                  encodeURIComponent(
                    "Please send me ZYXX menu and event updates at " + a + ".",
                  );
                set(url);
                window.location.href = url;
              }}
            >
              <input
                aria-label="Email address"
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
              />
              <button className="btn yellow">
                Subscribe <ArrowRight size={17} />
              </button>
            </form>
            {draft && (
              <small role="status">
                Send the draft in your email app to request updates.{" "}
                <a href={draft}>Reopen draft</a>
              </small>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="charcoal">
      <div className="wrap">
        <div className="footGrid">
          <div>
            <a href="/">
              <img src="/brand/logo.svg" alt="ZYXX Kitchen & Bar" />
            </a>
            <p>{r.description}</p>
            <a href={r.instagram}>
              Follow us on <Instagram />
            </a>
          </div>
          {[nav, links].map((list, i) => (
            <div key={i}>
              <h6>{i ? "Useful Links" : "Quick Links"}</h6>
              {list.map(([n, u]) => (
                <a key={u} href={u}>
                  {n}
                </a>
              ))}
            </div>
          ))}
          <div>
            <h6>Get In Touch</h6>
            <a href={"tel:+91" + r.phones[0]}>
              <Phone />
              {r.phones[0]}
            </a>
            <a href={"tel:+91" + r.phones[1]}>
              <Phone />
              {r.phones[1]}
            </a>
            <a href={"mailto:" + r.email}>
              <Mail />
              {r.email}
            </a>
            <a href={r.map}>
              <MapPin />
              {r.address}
            </a>
          </div>
        </div>
        <div className="copyright">
          © {r.year} {r.company} · ZYXX Kitchen & Bar　 {r.placeholders}
        </div>
      </div>
    </footer>
  );
}
export function Shell({
  path,
  title,
  children,
  cta = true,
  description = r.description,
}: {
  path: string;
  title: string;
  children: ReactNode;
  cta?: boolean;
  description?: string;
}) {
  return (
    <>
      <Head>
        <title>{"ZYXX Kitchen & Bar | " + title + " · Gurugram"}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title + " | ZYXX Kitchen & Bar"} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#111418" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: r.name,
              address: r.address,
              telephone: r.phones.map((n) => "+91" + n),
              email: r.email,
              sameAs: [r.instagram, r.listing],
              servesCuisine: ["Indian", "Asian", "Mediterranean", "Italian"],
              hasMap: r.map,
            }),
          }}
        />
      </Head>
      <Header path={path} />
      <main>
        {children}
        {cta && <CTA />}
      </main>
      <Footer />
    </>
  );
}
