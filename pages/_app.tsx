import type { AppProps } from "next/app";
import "@fontsource-variable/figtree";
import "@fontsource-variable/oswald";
import "../styles/global.css";
import "../styles/home.css";
import "../styles/menu.css";
import "../styles/info.css";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function App({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-enter]", {
        opacity: 0,
        y: 28,
        duration: 0.72,
        stagger: 0.115,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const kids = el.hasAttribute("data-stagger")
          ? Array.from(el.children)
          : [el];
        if (kids.length)
          gsap.from(kids, {
            opacity: 0,
            y: 52,
            duration: 0.78,
            stagger: 0.095,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          });
      });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const n = Number(el.dataset.count);
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: n,
            snap: { innerText: 1 },
            duration: 1.55,
            ease: "power2.out",
            scrollTrigger: { trigger: el, once: true, start: "top 95%" },
          },
        );
      });
    });
    return () => mm.revert();
  }, [router.asPath]);
  return <Component {...pageProps} />;
}
import "../styles/adjustments.css";
