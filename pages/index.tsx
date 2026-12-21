import Head from "next/head";
import { Shell } from "../components/Shell";
import Gallery from "../components/Gallery";
import { restaurant, reservationUrl } from "../data/restaurant";

export default function Home() {
  return <Shell home title="Where Gurgaon Comes Alive">
    <Head>
      <meta name="description" content="ZYXX Kitchen &amp; Bar at M3M Urbana Premium, Sector 67, Gurgaon. Explore food and beverage menus, discover the ambience and call to reserve a table." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurant) }} />
    </Head>

    <section id="home">
      <img className="hero" fetchPriority="high" src={restaurant.image} srcSet="/photos/DSC04011-1080.webp 1080w, /photos/DSC04011-2160.webp 2160w" sizes="(max-width: 720px) 1100px, 100vw" alt="ZYXX dining room under a glowing sculpted ceiling" />
      <div className="shade">
      </div>
      <div className="intro">
        <small>ZYXX Kitchen &amp; Bar</small>
        <h1>Where Gurgaon<br />
        <em>Comes Alive.</em>
      </h1>
      <p>Food. Drinks. Music. Unforgettable Nights.</p>
      <div className="actions">
        <a className="btn gold" href="/menu/">Explore menus</a>
      <a className="link" href="#ambience">Discover ZYXX <span>&#8595;</span>
    </a>
  </div>
</div>
<div className="base">
<a href="#visit">
<svg viewBox="0 0 24 24">
<path d="M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10Z" />
<circle cx="12" cy="10" r="3" />
</svg>M3M Urbana Premium, Sector 67, Gurgaon</a>
<a href="#visit">
<svg viewBox="0 0 24 24">
<circle cx="12" cy="12" r="9" />
<path d="M12 6V12L16 14" />
</svg>12 PM – 12 AM</a>
<a href={restaurant.sameAs}>
<svg viewBox="0 0 24 24">
<rect x="2" y="2" width="20" height="20" rx="6" />
<circle cx="12" cy="12" r="5" />
<circle cx="18" cy="6" r=".6" />
</svg>@zyxxgurgaon</a>
</div>
</section>
    <section id="ambience" className="split">
      <div>
        <small>The Art of Ambience</small>
        <h2>Inspired by Egypt.<br />Designed for Luxury.<br />
        <em>Created for Experiences.</em>
      </h2>
      <img loading="lazy" src="/photos/DSC04035-960.webp" width="960" height="1440" alt="Pendant lights above a corner booth" />
    </div>
    <div>
      <p>ZYXX Kitchen &amp; Bar is thoughtfully designed around a minimal Egyptian-inspired theme, blending timeless architectural influences with contemporary luxury and modern aesthetics.</p>
      <p>Every corner reflects a distinctive design philosophy, where subtle Egyptian elements, refined detailing, elegant textures and sophisticated lighting come together to create an atmosphere that is both luxurious and visually captivating.</p>
      <details open>
        <summary>More about the ambience</summary>
        <p>The interiors strike a beautiful balance between minimalism and grandeur, offering an aesthetically pleasing setting that feels exclusive, welcoming and effortlessly stylish.</p>
        <p>From intimate dining experiences to lively evenings and glamorous celebrations, the ambience at ZYXX adds a unique character to every occasion.</p>
        <p>Not just a place to dine, but a space to experience, admire and remember.</p>
        <p>Ancient Inspiration. Modern Luxury. Unforgettable Energy.</p>
      </details>
    </div>
  </section>
    <section id="about" className="center">
      <small>ZYXX Kitchen &amp; Bar</small>
      <h2>Eat. Drink. <em>Celebrate. Repeat.</em>
    </h2>
    <h3>Gurgaon’s Destination for Great Food, Signature Drinks &amp; Unforgettable Nights.</h3>
    <p>Welcome to ZYXX Kitchen &amp; Bar, where exceptional food meets extraordinary energy. Located at M3M Urbana Premium, Sector 67, Gurgaon, ZYXX is more than just a restaurant or bar — it’s a destination created for people who love good food, great music, signature cocktails and unforgettable experiences.</p>
    <p>Whether you’re planning a relaxed evening with friends, a special celebration, a corporate gathering or a high-energy night out, ZYXX brings together everything you need under one roof.</p>
    <p>Great food. Great music. Great company. That’s the ZYXX experience.</p>
    <details open>
      <summary>About ZYXX</summary>
      <h3>A Place Where Every Moment Becomes a Celebration.</h3>
      <p>Founded in 2025 by Atul Garg and Ashish Garg, ZYXX Kitchen &amp; Bar is a venture of Allied Foods India, envisioned as a vibrant social destination that brings together diverse culinary experiences, contemporary hospitality and an electrifying ambience.</p>
      <p>Inspired by the evolving lifestyle of Gurgaon, ZYXX was created with a simple philosophy: to make every visit an experience worth remembering.</p>
      <p>From carefully curated multi-cuisine delicacies and refreshing beverages to lively music and an energetic atmosphere, every element at ZYXX is designed to create the perfect balance between dining, entertainment and celebration.</p>
    </details>
  </section>
    <section id="menus">
      <small>Food &amp; Drinks</small>
      <div className="pair">
        <a href="/menu/" aria-label="Food Menu">
          <img loading="lazy" src="/photos/DSC04053-960.webp" width="960" height="1440" alt="A platter served at ZYXX" />Food Menu</a>
        <a href="/drinks/" aria-label="Beverage Menu">
          <img loading="lazy" src="/photos/DSC04081-960.webp" width="960" height="1440" alt="Orange cocktail in a stemmed glass" />Beverage Menu</a>
      </div>
    </section>
    <section id="experience" className="split">
      <div>
        <small>The ZYXX Experience</small>
        <h2>More Than Dining.<br />
        <em>It’s a Vibe.</em>
      </h2>
    </div>
    <div>
      <details open>
        <summary>Multi-Cuisine Delights</summary>
        <p>Explore a diverse menu featuring an exciting selection of global favourites, contemporary creations and comfort classics. Every dish is thoughtfully curated to bring flavour, quality and presentation together.</p>
        <p>Global flavours with Indian, Asian, Italian, Continental and Mediterranean influences.</p>
      </details>
      <details>
        <summary>Signature Drinks &amp; Bar Experience</summary>
        <p>Discover an exciting bar experience with refreshing cocktails, classic favourites and an extensive selection of beverages, perfectly crafted to complement every occasion.</p>
      </details>
      <details>
        <summary>High-Energy Party Destination</summary>
        <p>When the sun goes down, the energy goes up. With vibrant music, an electric atmosphere and an enthusiastic crowd, ZYXX transforms into the perfect destination to unwind, celebrate and dance the night away.</p>
        <p>Music-led evenings, themed nights and special performances.</p>
      </details>
      <details>
        <summary>Celebrations &amp; Special Occasions</summary>
        <p>Birthdays, anniversaries, reunions or simply a reason to get together — ZYXX provides the perfect setting to turn ordinary moments into extraordinary memories.</p>
        <p>Private celebrations include birthday parties, kitty parties, corporate events and social gatherings.</p>
      </details>
      <details>
        <summary>Corporate &amp; Social Gatherings</summary>
        <p>From professional get-togethers to informal networking evenings, enjoy a setting where great hospitality meets a lively social atmosphere.</p>
      </details>
    </div>
  </section>
    <section id="gallery" className="center">
      <small>Gallery</small>
      <h2>Food. Music. <em>People. Energy.</em>
    </h2>
    <p>At ZYXX, we believe that the best experiences happen when great food, refreshing drinks, good music and wonderful people come together.</p>
    <p>Come for the food. Stay for the drinks. Return for the vibe.</p>
    <Gallery />
    <a className="btn" href={restaurant.sameAs}>View on Instagram</a>
</section>
<section className="split" id="visit">
<div>
<small>Your Next Favourite Hangout</small>
<h2>Gather your people.<br />Pick your vibe.<br />
<em>Let the night begin.</em>
</h2>
<p>Whether it’s a weekday escape, a weekend party or a spontaneous night out, ZYXX is ready to make it special.</p>
</div>
<div>
<h3>Visit ZYXX Kitchen &amp; Bar</h3>
<p>M3M Urbana Premium, Sector 67, Gurugram, Haryana 122102<br />12 PM to 12 AM</p>
<div id="reserve">
  <div className="visit-actions">
    <a className="btn directions" href="https://www.google.com/maps/search/?api=1&amp;query=ZYXX+Kitchen+and+Bar+M3M+Urbana+Premium+Sector+67+Gurugram+122102">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      Get directions
    </a>
    <a className="btn gold" href={reservationUrl} target="_blank" rel="noopener noreferrer">Reserve on WhatsApp</a>
  </div>
<h3>Call to reserve a table</h3>
<a href="tel:+919289967701">9289967701</a> &nbsp; / &nbsp; <a href="tel:+919289967702">9289967702</a>
<p>
<a href="mailto:zyxxgurgaon@gmail.com">zyxxgurgaon@gmail.com</a>
</p>
</div>
</div>
</section>
  </Shell>;
}
