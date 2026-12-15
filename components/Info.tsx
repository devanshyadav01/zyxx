import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, Features, FAQ, Reviews, Stories, Reels } from "./Shared";
import { restaurant, photo } from "../data/restaurant";

export const articles = [
  {
    name: "What to Try on Your First Visit to ZYXX",
    slug: "first-visit-to-zyxx",
    description:
      "A guide to six signature dishes, from sesame-crusted naan to tempura prawns with thecha.",
    image: "chef",
    pair: ["bread", "kebab"],
    topic: "From the kitchen",
    title: "Begin with bread and a dip",
    middle: "Two ways with garlic",
    last: "Choose a main to share",
    cover: "pasta",
    opening:
      "Pull apart a piece of warm Laal Naan and use it to scoop up the roasted garlic labneh. The chilli and sesame on the crust give the bread a little heat and crunch. The cool labneh softens both.",
    next: "For a different take on garlic, try the Confit Garlic Cottage Cheese. It comes with malai broccoli. Order the two starters together and compare the mellow sweetness of the confit with the deeper flavour of the roast.",
    aside:
      "A good first order for two starts with one familiar flavour and one dish you’ve never tried.",
    second: "Follow the flavours across the menu",
    closing:
      "Mezze Flame Tikka brings grilled chicken, Middle Eastern spices and hummus to the same plate. If you prefer a little more heat, there’s Tempura Prawns & Thecha. Try a small dab of thecha before dipping the whole prawn.",
    finish:
      "For the centre of the table, choose between the tandoor-roasted lamb chops in Mutton Burrah Lazeez and the rich avocado and cheddar sauce on our signature spaghetti. Leave the menu open until everyone has picked a dessert.",
  },
  {
    name: "How to Plan a Celebration at ZYXX",
    slug: "planning-a-celebration",
    description:
      "From the first phone call to the last shared plate, here’s a simple plan for your next gathering.",
    image: "party",
    pair: ["table", "toast"],
    topic: "Celebrations",
    title: "Start with a head count",
    middle: "Ask about the details",
    last: "Leave room for the occasion",
    cover: "dining",
    opening:
      "A birthday dinner for eight and a reunion with twenty friends need different arrangements. Before you call, jot down your preferred date, a rough number of guests and when you’d like everyone to sit down.",
    next: "A few more details can help the team plan. Will some people arrive straight from work? Is anyone bringing a cake? Are there allergies the kitchen should know about? Ask what arrangements are possible before you send invitations.",
    aside:
      "Confirm the date, arrival time and group size directly with the restaurant before inviting your guests.",
    second: "Make the first order easy",
    closing:
      "A sharing board gives early arrivals something to enjoy while the rest of the group finds their seats. The Green Side combines paneer tikka, mushroom dahi kebab and tandoori broccoli. The Red Side brings together chicken, fish and mutton.",
    finish:
      "For a corporate dinner, leave a little room in the schedule for introductions. For birthdays, tell the team when you’re hoping to serve dessert. Call the restaurant to confirm any special arrangements.",
  },
  {
    name: "Inside the Art of Ambience at ZYXX",
    slug: "the-art-of-ambience",
    description:
      "How Egyptian influences, quiet details and warm light shape a night out in Sector 67.",
    image: "interior",
    pair: ["dining", "bar"],
    topic: "Design",
    title: "A little inspiration from Egypt",
    middle: "The beauty of restraint",
    last: "As the evening unfolds",
    cover: "cocktail",
    opening:
      "The brief for ZYXX Kitchen & Bar began with a question. How could a dining room borrow some of the grandeur of Egyptian architecture while still feeling comfortable enough for a spontaneous dinner with friends?",
    next: "The answer lies in restraint. Simple forms carry the architectural influence. Texture and subtle detailing reward a closer look. The finishing touch is the way light falls across those surfaces.",
    aside: "Inspired by Egypt. Designed for luxury. Created for experiences.",
    second: "One room, different evenings",
    closing:
      "At a table for two, the fine details come into focus between courses. At a birthday dinner, the way the room feels as a whole matters just as much. Both experiences shaped the design of ZYXX.",
    finish:
      "As dinner gives way to music and drinks, the room takes on a different character. Come early for a meal, stay for the music and see which part of the evening feels most like you.",
  },
  {
    name: "A Guide to Our Sharing Boards",
    slug: "sharing-boards",
    description:
      "Choose between warm mezze, tandoori favourites and sushi rolls for the middle of your table.",
    image: "spread",
    pair: ["sushi", "kebab"],
    topic: "On the menu",
    title: "Pass the pita",
    middle: "Make it a mezze night",
    last: "Order a board of rolls",
    cover: "table",
    opening:
      "When the table is divided between a little of this and a little of that, the mezze board is a good place to start. Tear off a piece of pita, taste the hummus and work your way around the dips.",
    next: "The Herbivore Mezze Board pairs falafel, spinach ricotta cigars and cottage cheese shish with muhammara, tzatziki and mutabal. The Carnivore’s board adds zaatar chicken, kibbeh and charmoula fish to the mix.",
    aside:
      "Leave the dips in the middle and put a little of each on your plate. Everyone gets to find a favourite.",
    second: "From the tandoor to Tokyo",
    closing:
      "If your group is craving smoky flavours, look for Tandoori Temptation. The Green Side features paneer and vegetables. The Red Side includes peri peri chicken tikka, Gondhoraj fish tikka and mutton seekh.",
    finish:
      "For a cooler start, try the Tokyo Rolls boards. The vegetarian selection pairs avocado, mushroom and asparagus rolls. The other board combines Thai basil chicken, Blue Dragon and prawn California rolls.",
  },
  {
    name: "The Crunch in a Good Sushi Roll",
    slug: "sushi-rolls",
    description:
      "Explore the textures of avocado, tempura asparagus and crisp vegetables in our sushi rolls.",
    image: "sushi",
    pair: ["salad", "fish"],
    topic: "From the kitchen",
    title: "Texture takes the lead",
    middle: "Add a little spice",
    last: "Sushi for the table",
    cover: "dining",
    opening:
      "An avocado roll gets much of its appeal from the contrast between the filling and the rice. Add cucumber and a crunchy topping, and the soft avocado becomes even more noticeable.",
    next: "Our Avocado Crunch Roll finishes with a dynamite drizzle. If you enjoy a little spice with something creamy, the Asparagus Cream Cheese Roll pairs tempura asparagus with cream cheese and spicy mayo.",
    aside:
      "Taste a piece of each roll before reaching for a dip. The differences are easiest to notice on the first bite.",
    second: "Choose your next roll",
    closing:
      "The Blue Dragon Roll combines blue pea rice with prawns, asparagus, pickled roots and tobiko. Prawns California pairs tempura prawns with avocado and cucumber, bringing the contrast between crisp and soft back to the table.",
    finish:
      "For a group, the Tokyo Rolls boards offer three different rolls in one order. Ask your server about ingredients and preparation before ordering if anyone at your table has an allergy.",
  },
  {
    name: "Three Ways to Finish With Biryani",
    slug: "three-biryanis",
    description:
      "Meet the vegetable, chicken and Ambur-style mutton biryanis on the ZYXX food menu.",
    image: "biryani",
    pair: ["indian", "chicken"],
    topic: "On the menu",
    title: "Choose a centrepiece",
    middle: "Slow cooking with dum",
    last: "Find your next side",
    cover: "curry",
    opening:
      "When everyone has been passing starters around the table, a shared biryani makes a natural next course. The rice carries the flavour of the ingredients it cooks with, so each of the three options takes a different direction.",
    next: "The Subz Dum Biryani brings mixed vegetables and rice together in a slow-cooked dish. Murgh Dum Biryani takes the same unhurried approach with chicken.",
    aside:
      "Let the table try the rice on its own first. You’ll taste what each ingredient brings to the dish.",
    second: "The Ambur connection",
    closing:
      "Our third biryani takes its name from Ambur in Tamil Nadu. Mutton is the centre of this version. If two people want to compare styles, ask the team about portions before ordering more than one.",
    finish:
      "The biryanis sit together under Urns of Aroma on the food menu. If you’re also ordering a gravy, you’ll find plain steamed rice and a choice of breads nearby.",
  },
  {
    name: "A Sweet Ending for Every Table",
    slug: "desserts-to-share",
    description:
      "A closer look at the seven desserts on our menu, from blueberry phirni to shrikhand tiramisu.",
    image: "dessert",
    pair: ["dining", "table"],
    topic: "On the menu",
    title: "Start with a favourite",
    middle: "A touch of fruit",
    last: "For the chocolate lover",
    cover: "chef",
    opening:
      "There’s a particular pleasure in seeing a familiar dessert arrive at the end of a long dinner. For some of us it’s a bowl of slow-set phirni. For others it’s the first bite of warm malpua with kesari rabri.",
    next: "The phirni comes plain or with blueberry. If you’re in the mood for fruit, there’s also Mango Tres Leches and Apple’s Orchard, an apple-shaped pineapple mousse with chocolate soil.",
    aside:
      "Try ordering one familiar dessert and one unexpected pairing, with enough spoons to pass both around.",
    second: "A meeting of two traditions",
    closing:
      "Chandni Chowk To Time Square brings New York cheesecake together with rasmalai and saffron milk. Shrikhand Tiramisu gives an Indian classic the layered presentation of an Italian dessert.",
    finish:
      "For anyone who has been waiting for chocolate, the Biscoff Fudge Brownie rounds out the selection. Let your server know about any allergies before sharing desserts.",
  },
];

type Entry = (typeof articles)[number];
const articleURL = (entry: Entry) => "/blogs/" + entry.slug + "/";

function Banner({
  page,
  title,
  description,
}: {
  page: "about" | "blog" | "contact";
  title: string;
  description: string;
}) {
  return (
    <div className={"info-banner info-" + page}>
      <div className="wrap">
        <div data-enter className="info-intro">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

function ImageShow() {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const images = ["dining", "chef", "kebab", "bar", "event"];
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    const frame = requestAnimationFrame(update);
    motion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setIndex((n) => (n + 1) % images.length),
      4000,
    );
    return () => window.clearInterval(timer);
  }, [playing, images.length]);
  return (
    <button
      type="button"
      className="info-show"
      onClick={() => setPlaying(!playing)}
      aria-label={
        (playing ? "Pause" : "Play") + " illustrative dining slideshow"
      }
    >
      {images.map((image, n) => (
        <img
          key={image}
          className={n === index ? "showing" : ""}
          src={photo(image)}
          alt=""
          loading="lazy"
        />
      ))}
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r="31"
          stroke="white"
          fill="#11141844"
          strokeWidth="2"
        />
        <path
          fill="white"
          d={playing ? "M22 20h7v24h-7zM35 20h7v24h-7z" : "M25 18v28l22-14z"}
        />
      </svg>
    </button>
  );
}

const aboutSections = [
  [
    "Our beginnings",
    "Atul Garg and Ashish Garg founded ZYXX Kitchen & Bar in 2025 as a venture of Allied Foods India. They wanted to create a place in Gurgaon where a meal with friends could turn into a whole evening out.",
  ],
  [
    "The art of ambience",
    "Egyptian architecture inspired our interiors. Clean lines, subtle details, warm light and rich textures give the room a sense of grandeur while keeping a table for two intimate.",
  ],
  [
    "Food, music and people",
    "Our menu brings Indian favourites together with Mediterranean, Asian and Middle Eastern flavours. As the evening unfolds, the music picks up and the bar becomes a gathering place.",
  ],
];

const experiences = [
  [
    "Global flavours",
    "From Asian dumplings to the tandoor, choose a few favourites to share with friends.",
    "M3 3v6a4 4 0 0 0 8 0V3M7 3v18M20 21V3c-4 2-5 6-5 11h5",
  ],
  [
    "Signature drinks",
    "Ask the bar team about a signature cocktail or stay with a classic you love.",
    "M2 4h20L12 14 2 4ZM12 14v7m-5 0h10M6 8h12",
  ],
  [
    "Music after dark",
    "Gather your people for an evening of music, conversation and dancing in Gurgaon.",
    "M9 17V5l11-2v12M9 9l11-2M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM20 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z",
  ],
];

function LineIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export function About() {
  return (
    <>
      <section>
        <Banner
          page="about"
          title="ZYXX — Where Every Moment Becomes a Celebration"
          description="Welcome to ZYXX Kitchen & Bar in Sector 67, Gurgaon. We bring people together over food from around the world, signature cocktails and music that carries a relaxed dinner into a lively evening with friends."
        />
      </section>
      <Features />
      <section className="section">
        <div className="wrap">
          <div className="info-overview" data-reveal>
            <h2>Inside the World of ZYXX Kitchen & Bar</h2>
            <p>
              At M3M Urbana Premium in Gurgaon, our kitchen draws on the spice
              markets of the Middle East, the sunshine of the Mediterranean and
              the flavours of Asia and India. Start with mezze, pass around the
              sushi and stay for a drink as the music picks up.
            </p>
          </div>
          <div className="info-facts">
            <ImageShow />
            <div className="info-counts">
              {(
                [
                  [136, "Dishes on the Menu"],
                  [15, "Food Categories"],
                  [6, "Signature Dishes"],
                  [2025, "Year Founded"],
                ] as const
              ).map(([value, label]) => (
                <div key={label}>
                  <h4>
                    <span data-count={value}>{value}</span>
                  </h4>
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <h2 className="info-story-title" data-reveal>
            From an Idea in Gurgaon to a Kitchen, a Bar and a Place to Gather
          </h2>
          <div className="info-story">
            <div className="info-story-left" data-reveal>
              <img
                loading="lazy"
                src={photo("curry")}
                alt="Illustrative Indian curry"
              />
              <div className="info-strip">
                <h5>A Taste of the ZYXX Menu</h5>
                <p>From our kitchen to your table</p>
                <div aria-hidden="true">
                  {[0, 1].map((copy) => (
                    <div key={copy}>
                      {[
                        "pizza",
                        "salad",
                        "biryani",
                        "sushi",
                        "chicken",
                        "dessert",
                        "kebab",
                        "pasta",
                        "indian",
                      ].map((slug) => (
                        <img
                          loading="lazy"
                          key={slug}
                          src={photo(slug)}
                          alt=""
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="info-story-right" data-reveal>
              <a
                className="info-founders"
                href={restaurant.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <h4>Since 2025</h4>
                <img
                  src="/brand/logo.svg"
                  alt="ZYXX Kitchen & Bar"
                  loading="lazy"
                />
                <p>A venture of Allied Foods India</p>
              </a>
              <div className="info-history">
                {aboutSections.map(([title, text]) => (
                  <div key={title}>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section charcoal">
        <div className="wrap info-benefits">
          <div className="info-invite" data-reveal>
            <div>
              <h2>Make Your Next Night Out a ZYXX Night</h2>
              <p>
                Bring friends for a birthday, meet the team after work or plan a
                reunion. Talk to us about the date and the size of your group.
              </p>
              <Button href="/contact-us/" variant="light">
                Contact Us
              </Button>
            </div>
            <a href="/menu/" className="info-badge">
              <span>
                {["kebab", "pizza", "sushi"].map((slug) => (
                  <img key={slug} src={photo(slug)} loading="lazy" alt="" />
                ))}
              </span>
              <strong>Explore all 15 food categories</strong>
            </a>
          </div>
          <div className="info-experiences" data-reveal>
            <img src={photo("pizza")} alt="Illustrative pizza" loading="lazy" />
            <div>
              {experiences.map(([title, text, icon]) => (
                <div key={title}>
                  <LineIcon path={icon} />
                  <h5>{title}</h5>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Reviews />
      <FAQ />
      <Stories />
      <Reels />
    </>
  );
}

function StoryLink({
  entry,
  featured = false,
}: {
  entry: Entry;
  featured?: boolean;
}) {
  return (
    <a
      className={featured ? "journal-feature" : "journal-tile"}
      href={articleURL(entry)}
    >
      <div className="journal-photo">
        <img loading="lazy" src={photo(entry.image)} alt="" />
      </div>
      <div className="journal-summary">
        <div className="journal-meta">
          <span>{entry.topic}</span>
          <span>1 min read</span>
        </div>
        {featured ? <h2>{entry.name}</h2> : <h5>{entry.name}</h5>}
        <p>{entry.description}</p>
      </div>
    </a>
  );
}

function JournalList({ exclude }: { exclude?: string }) {
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const entries = articles.filter((entry) => entry.slug !== exclude);
  const perPage = exclude ? 3 : 6;
  const changePage = () => {
    setPage((p) => 1 - p);
    top.current?.scrollIntoView({ block: "start" });
  };
  return (
    <section
      className={"section journal-list " + (exclude ? "charcoal" : "dark")}
    >
      <div className="wrap" ref={top}>
        {exclude ? (
          <div className="split" data-reveal>
            <h2>Keep Exploring — More ZYXX Favourites</h2>
            <Button href="/blog/">Browse More Blog Posts</Button>
          </div>
        ) : (
          <div className="journal-title" data-reveal>
            <h2>From the Kitchen to the Dance Floor</h2>
            <p>
              Get to know the dishes, people and ideas behind ZYXX Kitchen &
              Bar. Find a new favourite or start planning your next evening in
              Gurgaon.
            </p>
          </div>
        )}
        <div className="journal-grid" data-reveal>
          {entries.slice(page * perPage, (page + 1) * perPage).map((entry) => (
            <StoryLink entry={entry} key={entry.slug} />
          ))}
        </div>
        {!exclude && entries.length > perPage && (
          <button type="button" className="journal-page" onClick={changePage}>
            {page ? "← Previous" : "Next →"}
          </button>
        )}
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <>
      <section>
        <Banner
          page="blog"
          title="Fresh Flavours & Food Stories From the ZYXX Kitchen"
          description="Meet the dishes on our menu, explore the design of the dining room and find ideas for your next celebration in Gurgaon."
        />
      </section>
      <section className="section cream journal-trending">
        <div className="wrap">
          <div className="journal-title" data-reveal>
            <h2>Trending Flavours — Our Top Stories</h2>
            <p>
              Deciding what to order or where to host a birthday dinner? These
              stories take you from the first plate on the table to a night out
              with friends.
            </p>
          </div>
          <div data-reveal>
            <StoryLink entry={articles[0]} featured />
          </div>
          <div className="journal-grid" data-reveal>
            {articles.slice(1, 4).map((entry) => (
              <StoryLink key={entry.slug} entry={entry} />
            ))}
          </div>
        </div>
      </section>
      <JournalList />
    </>
  );
}

function Share({ entry }: { entry: Entry }) {
  const [status, setStatus] = useState("");
  async function share(kind: string) {
    const url = window.location.href;
    if (kind === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        setStatus("Link copied");
      } catch {
        setStatus("Copy the address from your browser to share this story.");
      }
    } else if (kind === "email") {
      window.location.href =
        "mailto:?subject=" +
        encodeURIComponent(entry.name) +
        "&body=" +
        encodeURIComponent(url);
    } else {
      window.open(
        "https://wa.me/?text=" + encodeURIComponent(entry.name + " " + url),
        "_blank",
        "noopener,noreferrer",
      );
    }
  }
  return (
    <div className="journal-share">
      <strong>Share this story</strong>
      <button
        type="button"
        aria-label="Share by email"
        onClick={() => share("email")}
      >
        <LineIcon path={mailIcon} />
      </button>
      <button
        type="button"
        aria-label="Share on WhatsApp"
        onClick={() => share("whatsapp")}
      >
        <LineIcon path="M5 18 2 22l6-2a9 9 0 1 0-3-2Zm4-9 2 3 4 2" />
      </button>
      <button
        type="button"
        aria-label="Copy link"
        onClick={() => share("copy")}
      >
        <LineIcon path="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2" />
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export function Article({ slug }: { slug: string }) {
  const entry = articles.find((item) => item.slug === slug);
  if (!entry) return <Blog />;
  return (
    <>
      <section className="journal-banner charcoal">
        <div className="wrap" data-reveal>
          <div>
            <div className="journal-meta">
              <span>{entry.topic}</span>
              <span>1 min read</span>
            </div>
            <h1>{entry.name}</h1>
            <p>{entry.description}</p>
          </div>
          <img src={photo(entry.image)} alt="" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <article className="journal-body">
            <div data-reveal>
              <h2>{entry.title}</h2>
              <p>{entry.opening}</p>
              <img
                className="journal-cover"
                src={photo(entry.cover)}
                alt=""
                loading="lazy"
              />
              <h2>{entry.middle}</h2>
              <p>{entry.next}</p>
              <blockquote>{entry.aside}</blockquote>
              <h2>{entry.second}</h2>
              <p>{entry.closing}</p>
            </div>
            <div className="journal-pair" data-reveal>
              {entry.pair.map((image) => (
                <img key={image} loading="lazy" src={photo(image)} alt="" />
              ))}
            </div>
            <div data-reveal>
              <h2>{entry.last}</h2>
              <p>{entry.finish}</p>
            </div>
            <Share entry={entry} />
          </article>
        </div>
      </section>
      <JournalList exclude={slug} />
    </>
  );
}

const mailIcon =
  "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 6l10 7 10-7";
const phoneIcon =
  "M5 2c1 0 2 0 3 2l2 4-3 3c1 2 4 5 6 6l3-3 5 3c1 1 1 2 0 3-1 2-4 2-6 1C8 18 4 14 2 7c0-2 1-5 3-5Z";
const pinIcon =
  "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z";

export function Contact() {
  const [notice, setNotice] = useState("");
  const mapQuery = encodeURIComponent(
    restaurant.name + ", " + restaurant.address,
  );
  function email(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const address = String(form.get("email")).trim();
    const message = String(form.get("message")).trim();
    if (!name || !message) {
      setNotice("Please enter your name and a message.");
      return;
    }
    const body = message + "\n\n" + name + "\n" + address;
    window.location.href =
      "mailto:" +
      restaurant.email +
      "?subject=" +
      encodeURIComponent("ZYXX enquiry from " + name) +
      "&body=" +
      encodeURIComponent(body);
    setNotice(
      "Send your draft in your email app. If it doesn’t open, email " +
        restaurant.email +
        ".",
    );
  }
  return (
    <>
      <section className="info-contact-section">
        <Banner
          page="contact"
          title="Let’s Chat — Plan Your Next Visit to ZYXX"
          description="Visit ZYXX Kitchen & Bar from 12 PM to 12 AM. Call our team for table reservations, private celebrations and corporate gatherings."
        />
        <div className="wrap">
          <div className="info-contact-card" data-reveal>
            <form
              onSubmit={email}
              method="post"
              action={"mailto:" + restaurant.email}
              encType="text/plain"
            >
              <label>
                Your Name*
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength={90}
                  placeholder="Enter your name"
                />
              </label>
              <label>
                Email Address*
                <input
                  type="email"
                  required
                  name="email"
                  autoComplete="email"
                  maxLength={150}
                  placeholder="Enter your email"
                />
              </label>
              <label>
                Message*
                <textarea
                  name="message"
                  required
                  maxLength={1200}
                  placeholder="How can we help?"
                />
              </label>
              <button type="submit">
                Open Email Draft <LineIcon path="M3 12h18m-8-8 8 8-8 8" />
              </button>
              <p role="status">{notice}</p>
            </form>
            <div className="info-location">
              <iframe
                title="ZYXX Kitchen & Bar on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={
                  "https://www.google.com/maps?q=" +
                  mapQuery +
                  "&z=16&output=embed"
                }
              />
              <div className="info-details">
                <div>
                  <span>
                    <LineIcon path={phoneIcon} />
                  </span>
                  <div>
                    {restaurant.phones.map((n) => (
                      <a href={"tel:+91" + n} key={n}>
                        +91 {n}
                      </a>
                    ))}
                  </div>
                </div>
                <a href={"mailto:" + restaurant.email}>
                  <span>
                    <LineIcon path={mailIcon} />
                  </span>
                  {restaurant.email}
                </a>
                <a href={restaurant.map} target="_blank" rel="noreferrer">
                  <span>
                    <LineIcon path={pinIcon} />
                  </span>
                  {restaurant.address}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Reviews />
      <FAQ />
    </>
  );
}
