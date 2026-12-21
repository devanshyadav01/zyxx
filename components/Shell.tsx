import { reservationUrl } from "../data/restaurant";
import Head from "next/head";
import { useEffect, useState, type ReactNode } from "react";

const sections = [
  ["home", "Home"], ["ambience", "Ambience"], ["about", "About"],
  ["menus", "Menus"], ["experience", "Experiences"],
  ["gallery", "Gallery"], ["visit", "Contact"]
];

export function Shell({ children, title, home = false }: {
  children: ReactNode; title: string; home?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(home ? "home" : "menus");
  useEffect(() => {
    function update() {
      if (!home) return;
      const visible = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145);
      setActive(window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
        ? "visit" : visible.at(-1)?.[0] ?? "home");
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", escape);
    };
  }, [home]);
  const prefix = home ? "#" : "/#";
  return <>
    <Head>
      <title>{title + " | ZYXX Kitchen & Bar, Gurgaon"}</title>
      <meta name="theme-color" content="#0c0d0d" />
    </Head>
    <header>
      <a className="brand" href={prefix+"home"} onClick={() => setOpen(false)}><img src="/brand/logo.svg" alt="ZYXX Kitchen & Bar" width="174" height="54" /></a>
      <nav id="nav" className={open ? "open" : ""} aria-label="Main">
        {sections.map(([id, label]) => <a key={id} href={id === "menus" ? "/menu/" : prefix+id}
          onClick={() => setOpen(false)} className={active === id ? "active" : ""}
          aria-current={active === id ? "location" : undefined}>{label}</a>)}
      </nav>
      <a className="btn" href={reservationUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Reserve a table <span>↗</span></a>
      <button aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav"
        onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
    </header>
    <main onClickCapture={() => { if (open) setOpen(false); }}>{children}</main>
    <footer>ZYXX — Where Gurgaon Comes Alive.<br />A Venture of Allied Foods India<br />
      Founded by Atul Garg &amp; Ashish Garg | Est. 2025
      <div className="developer-credit">
        Developed with
        <svg className="credit-heart" viewBox="0 0 24 24" role="img" aria-label="love">
          <path d="M12 21 3.5 12.6C-2 7 5.8-1 12 5.7 18.2-1 26 7 20.5 12.6Z" />
        </svg>
        by <strong className="mapzy-wordmark">map<span>z</span>y</strong>
      </div>
    </footer>
  </>;
}
