import { useState, useRef, ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ChefHat,
  Martini,
  Music,
  PartyPopper,
  Plus,
  Expand,
  X,
  Play,
  ArrowUpRight,
} from "lucide-react";
import { photo, restaurant as r } from "../data/restaurant";
import { articles } from "./Info";
export function Instagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function Button({
  href,
  children,
  variant = "yellow",
  small = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "light" | "dark" | "outline" | "yellow";
  small?: boolean;
}) {
  return (
    <a className={"btn " + variant + (small ? " small" : "")} href={href}>
      {children}
      <svg width="15" height="14" viewBox="0 0 15 14" fill="none" aria-hidden>
        <path
          d="M1 7h12.5M7.5 1l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
export function Heading({
  title,
  description,
  left = false,
}: {
  title: string;
  description?: string;
  left?: boolean;
}) {
  return (
    <div data-reveal className={"heading" + (left ? " left" : "")}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Features() {
  const cards = [
    [
      "Global Flavours",
      "From Middle Eastern mezze to Indian grills and dim sums.",
      ChefHat,
    ],
    [
      "Signature Drinks",
      "Classic cocktails and new favourites from the bar.",
      Martini,
    ],
    [
      "Music After Dark",
      "Stay for lively evenings and a dance with friends.",
      Music,
    ],
    [
      "Private Celebrations",
      "Bring everyone together for birthdays and work events.",
      PartyPopper,
    ],
  ] as const;
  return (
    <section className="section cream features">
      <div data-reveal data-stagger className="wrap featureGrid">
        {cards.map(([name, text, Icon]) => (
          <div key={name}>
            <Icon size={40} strokeWidth={1.5} />
            <h5>{name}</h5>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
const notes = [
  [
    "Our kitchen",
    "spread",
    "Our menu is a celebration of bold global influences, seamlessly blending the spice markets of the Middle East, the sun-kissed flavours of the Mediterranean and the umami depth of Asia.",
  ],
  [
    "Our bar",
    "drinks",
    "Discover an exciting bar experience with refreshing cocktails, classic favourites and an extensive selection of beverages, perfectly crafted to complement every occasion.",
  ],
  [
    "Our interiors",
    "interior",
    "Every corner reflects a distinctive design philosophy, where subtle Egyptian elements, refined detailing, elegant textures and sophisticated lighting come together.",
  ],
  [
    "Our evenings",
    "event",
    "From intimate dining experiences to lively evenings and glamorous celebrations, the ambience at ZYXX adds a unique character to every occasion.",
  ],
  [
    "Our story",
    "dining",
    "Inspired by the evolving lifestyle of Gurgaon, ZYXX was created with a simple philosophy. We want to make every visit an experience worth remembering.",
  ],
];
export function Reviews() {
  const [active, set] = useState(0),
    touch = useRef(0);
  const step = (d: number) => set((v) => v + d);
  return (
    <section className="section reviews" aria-label="Notes from ZYXX">
      <div className="wrap split">
        <Heading
          title="A Few Words From Our Kitchen & Bar"
          description="Meet the people and ideas behind our food, our Egyptian-inspired interiors and our evenings in Gurgaon."
          left
        />
        <div className="reviewLink">
          <div className="thumbs">
            {["dining", "chef", "drinks", "pizza"].map((k) => (
              <img key={k} src={photo(k)} alt="" />
            ))}
          </div>
          <a href={r.listing}>Read reviews on Zomato ↗</a>
        </div>
      </div>
      <div
        className="carousel"
        data-reveal
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1);
        }}
      >
        {Array.from({ length: 9 }, (_, i) => {
          const j = i - 4 + active,
            [name, img, text] =
              notes[((j % notes.length) + notes.length) % notes.length];
          return (
            <div
              className="note"
              key={j}
              aria-hidden={i !== 4}
              style={{
                transform:
                  "translateX(calc(" + (i - 4) + " * (100% + var(--space))))",
              }}
            >
              <span className="quote" aria-hidden>
                “
              </span>
              <p>{text}</p>
              <div>
                <img src={photo(img)} alt="" />
                <div>
                  <h6>{name}</h6>
                  <p>ZYXX Kitchen & Bar</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="arrows">
        <button aria-label="Previous slide" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Next slide" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null),
    [open, set] = useState(0);
  const change = (d: number) =>
    set((v) => (v + d + r.gallery.length) % r.gallery.length);
  function pic(i: number) {
    return (
      <button
        key={i}
        className={"gpic g" + i}
        aria-label={"Open illustrative " + r.gallery[i] + " photo"}
        onClick={() => {
          set(i);
          dialog.current?.showModal();
        }}
      >
        <img
          loading="lazy"
          src={photo(r.gallery[i])}
          alt={r.gallery[i] + " illustration"}
        />
        <span>
          <Expand size={20} />
        </span>
      </button>
    );
  }
  return (
    <section className="section cream gallery">
      <div className="wrap">
        <Heading
          title="Taste Through the Lens"
          description="Explore an illustrative gallery of food, drinks and celebrations. Visit @zyxxgurgaon for photographs from ZYXX Kitchen & Bar."
        />
        <div data-reveal data-stagger className="mosaic">
          <div>
            {pic(0)}
            <div>
              {pic(1)}
              <div className="stat dark">
                <h2 data-count="15">15</h2>
                <h5>Menu Categories</h5>
              </div>
            </div>
          </div>
          <div>
            <div>
              {pic(2)}
              {pic(3)}
            </div>
            {pic(4)}
          </div>
          <div>
            <div>
              <div className="stat yellow">
                <h2 data-count="136">136</h2>
                <h5>Dishes on the Menu</h5>
              </div>
              {pic(5)}
            </div>
            {pic(6)}
          </div>
        </div>
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Illustrative gallery"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") change(1);
          if (e.key === "ArrowLeft") change(-1);
        }}
      >
        <button
          aria-label="Close gallery"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <button aria-label="Previous photo" onClick={() => change(-1)}>
          <ArrowLeft />
        </button>
        <img
          src={photo(r.gallery[open])}
          alt={"Illustrative " + r.gallery[open]}
        />
        <button aria-label="Next photo" onClick={() => change(1)}>
          <ArrowRight />
        </button>
        <small>
          {open + 1} / {r.gallery.length} · Illustrative photo
        </small>
      </dialog>
    </section>
  );
}
const faqs = [
  [
    "Where can I find ZYXX Kitchen & Bar in Gurgaon?",
    r.address + ". Follow the directions link in the footer for Google Maps.",
  ],
  [
    "What are your opening hours?",
    "ZYXX Kitchen & Bar is open from 12 PM to 12 AM.",
  ],
  [
    "How do I make a table reservation at ZYXX?",
    "Call " +
      r.phones.join(" or ") +
      " with your date, preferred time and group size. Our team will confirm availability.",
  ],
  [
    "What kind of food do you serve?",
    "Our menu includes progressive Indian dishes, Asian favourites, Middle Eastern mezze, pizza, pasta and desserts.",
  ],
  [
    "Do you have vegetarian options?",
    "Yes. Look for the vegetarian markers on the full PDF menu. Please discuss allergies with your server before ordering.",
  ],
  [
    "Can I host a private celebration?",
    "We welcome birthday parties, anniversaries, reunions and corporate gatherings. Call our events team to discuss your plans.",
  ],
  [
    "Where can I find ZYXX events?",
    "Follow @zyxxgurgaon on Instagram or call the venue to check what’s on for your chosen evening.",
  ],
];
export function FAQ() {
  const [active, set] = useState(-1);
  return (
    <section className="section dark faq">
      <div className="wrap">
        <Heading
          title="Frequently Asked Questions"
          description="Find answers about our menu, opening hours, reservations and celebrations at ZYXX."
        />
        <div className="faqGrid">
          <div data-reveal>
            <img
              loading="lazy"
              src={photo("interior")}
              alt="Illustrative dining room"
            />
            <p>
              Still have a question? Get in touch with the ZYXX team to plan
              your next visit, celebration or corporate gathering.
            </p>
            <Button variant="light" href="/contact-us/">
              Contact Us
            </Button>
          </div>
          <div className="questions" data-reveal>
            {faqs.map(([q, a], i) => (
              <div key={q}>
                <button
                  aria-expanded={active === i}
                  aria-controls={"answer-" + i}
                  onClick={() => set(active === i ? -1 : i)}
                >
                  <span>{q}</span>
                  <Plus size={22} />
                </button>
                <div
                  className="answer"
                  aria-hidden={active !== i}
                  id={"answer-" + i}
                >
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Stories() {
  return (
    <section className="section pattern stories">
      <div className="wrap">
        <div className="split">
          <Heading
            title="Taste the Talk – Our Food Stories"
            description="Find out what’s cooking in Sector 67, from the dishes that inspired our menu to ideas for your next evening together."
            left
          />
          <Button variant="outline" href="/blog/">
            Explore All Articles
          </Button>
        </div>
        <div className="storyGrid" data-reveal data-stagger>
          {articles.slice(0, 3).map((a) => (
            <a key={a.slug} href={"/blogs/" + a.slug + "/"}>
              <div className="photo">
                <img src={photo(a.image)} alt="" loading="lazy" />
              </div>
              <p>ZYXX Kitchen & Bar　 |　 Gurgaon</p>
              <h5>
                {a.name}
                <ArrowUpRight size={22} />
              </h5>
              <p>{a.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Reels() {
  const shots = ["cocktail", "noodles", "dining", "drinks", "party", "chef"];
  return (
    <section className="section cream reels">
      <div className="wrap">
        <Heading
          title="Bite-Sized Fun on Reels"
          description="Follow @zyxxgurgaon for our latest food, drinks and nights out. Visit Instagram to see the original reels."
        />
        <a href={r.instagram} className="btn yellow">
          <Instagram />
          Follow ZYXX
        </a>
      </div>
      <div className="track">
        {[0, 1, 2].map((j) => (
          <div key={j}>
            {shots.map((k) => (
              <a
                key={k}
                aria-label="View ZYXX on Instagram"
                href={r.instagram}
                tabIndex={j === 0 ? 0 : -1}
              >
                <img loading="lazy" src={photo(k)} alt="" />
                <Play fill="white" size={40} />
                <span>@zyxxgurgaon</span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
