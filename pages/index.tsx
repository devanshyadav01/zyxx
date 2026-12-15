import { restaurant as r, photo } from "../data/restaurant";
import { Shell } from "../components/Shell";
import {
  Button,
  Features,
  Reviews,
  Gallery,
  FAQ,
  Stories,
  Reels,
} from "../components/Shared";
import { Badge, Categories, Deals, DishList } from "../components/Food";
import { MapPin } from "lucide-react";
function Hero() {
  return (
    <section className="hero dark">
      <div className="wrap">
        <div className="heroCopy">
          <div data-enter>
            <img src={photo("salad")} alt="" />
            ZYXX Kitchen &amp; Bar
          </div>
          <h1 className="display" data-enter>
            Where Gurgaon
            <br /> Comes Alive
          </h1>
          <p data-enter>{r.description}</p>
          <div className="heroActions" data-enter>
            <Button href="/menu/">Explore Menu</Button>
            <a href={r.map}>
              <MapPin size={23} /> Sector 67, Gurugram
            </a>
          </div>
        </div>
        <div className="decor" data-enter>
          <Badge />
          <svg
            viewBox="0 0 60 48"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M36 46Q-5 34 3 28Q7 24 34 34Q17 2 24 3Q29 1 43 28Q36 2 42 2Q47 1 58 29" />
          </svg>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M4 23L4 10M14 28Q23 19 30 4M22 36Q32 34 37 29" />
          </svg>
        </div>
      </div>
    </section>
  );
}
function Background() {
  return (
    <section className="section pattern history">
      <div className="wrap">
        <div data-reveal className="heading">
          <h2>
            More Than Dining.
            <br />
            It’s the ZYXX Experience.
          </h2>
          <p>
            Founded by Atul Garg and Ashish Garg in 2025, ZYXX brings global
            flavours, signature drinks and lively evenings to M3M Urbana Premium
            in Sector 67, Gurgaon.
          </p>
        </div>
        <div className="historyGrid" data-reveal data-stagger>
          <div>
            {[
              [136, "Menu Items"],
              [15, "Food Categories"],
              [6, "Signature Dishes"],
              [2025, "Year Founded"],
            ].map(([n, t]) => (
              <div key={n}>
                <h4 data-count={n}>{n}</h4>
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="cream">
              <h4>The Art of Ambience</h4>
              <p>
                Egyptian architecture inspired the interiors at ZYXX. Refined
                textures, soft lighting and sculptural details bring a sense of
                occasion to a quiet dinner or a night of dancing.
              </p>
              <Button href="/about/" variant="outline">
                Learn More
              </Button>
            </div>
            <div className="yellow">
              <div className="thumbs">
                {["dining", "drinks", "pizza"].map((k) => (
                  <img key={k} src={photo(k)} alt="" />
                ))}
              </div>
              <h5>Eat. Drink. Celebrate.</h5>
            </div>
          </div>
          <img
            loading="lazy"
            src={photo("dining")}
            alt="Illustrative dining experience"
          />
        </div>
      </div>
    </section>
  );
}
function Events() {
  return (
    <section className="section dark events">
      <div className="wrap">
        <div className="split" data-reveal>
          <h2>Gather Your People for Every Celebration</h2>
          <div>
            <p>
              From an intimate birthday to a company dinner, talk to us about
              bringing everyone together at ZYXX.
            </p>
            <Button href="/contact-us/" variant="light">
              Contact Us
            </Button>
          </div>
        </div>
        <div className="occasions" data-reveal data-stagger>
          {[
            ["Birthdays", "A table with friends", "dessert"],
            ["Corporate", "Gather with colleagues", "table"],
            ["Social Events", "Music and celebrations", "toast"],
          ].map(([n, t, k]) => (
            <a key={n} href="/contact-us/">
              <img src={photo(k)} loading="lazy" alt="" />
              <h5>{n}</h5>
              <p>{t}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <Shell title="Where Gurgaon Comes Alive" path="/">
      <Hero />
      <Categories />
      <Deals />
      <DishList />
      <Background />
      <Features />
      <Events />
      <Reviews />
      <Gallery />
      <FAQ />
      <Stories />
      <Reels />
    </Shell>
  );
}
