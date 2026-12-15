import { useState, useRef } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { categories, MenuCategory } from "../data/menu";
import { categoryPhotos, photo, restaurant as r } from "../data/restaurant";
import { Button, Heading, Gallery, Reviews, FAQ } from "./Shared";
export const dishes = categories.flatMap((cat, i) =>
  cat.items.map((item, j) => ({
    ...item,
    category: cat.name,
    group: cat.slug,
    img:
      i === 0
        ? ["bread", "indian", "pasta", "kebab", "fish", "spread"][j]
        : categoryPhotos[i],
  })),
);
function Frame({ img, label }: { img: string; label: string }) {
  return (
    <div className="photo">
      <img
        src={photo(img)}
        alt={label + " · illustrative photo"}
        loading="lazy"
      />
      <span>
        <ArrowRight size={22} />
      </span>
    </div>
  );
}
export function Badge({ menu = false }: { menu?: boolean }) {
  return (
    <div className={"seal" + (menu ? " menuSeal" : "")}>
      <svg viewBox="0 0 200 200" aria-hidden>
        {[1, 0.94].map((scale, i) => (
          <path
            key={i}
            transform={"translate(100 100) scale(" + scale + ")"}
            d={
              Array.from({ length: 180 }, (_, i) => {
                const a = (i * Math.PI) / 90,
                  r = 91 + 3.2 * Math.cos(12 * a);
                return (
                  (i ? "L" : "M") +
                  (r * Math.cos(a)).toFixed(2) +
                  " " +
                  (r * Math.sin(a)).toFixed(2)
                );
              }).join("") + " Z"
            }
            fill={menu ? "#ffe100" : "white"}
            stroke="#111418"
            strokeWidth={i ? 1.3 : 2.2}
          />
        ))}
      </svg>
      <div>
        Opening Hours<b>12 PM</b>to Midnight
      </div>
    </div>
  );
}
function Pager({
  count,
  current,
  onChange,
}: {
  count: number;
  current: number;
  onChange: (i: number) => void;
}) {
  return count > 1 ? (
    <div className="pager">
      {current > 0 && (
        <button className="btn light" onClick={() => onChange(current - 1)}>
          <ChevronLeft size={16} />
          Previous
        </button>
      )}
      {current + 1 < count && (
        <button className="btn light" onClick={() => onChange(current + 1)}>
          Next
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  ) : null;
}
export function Categories({ full = false }: { full?: boolean }) {
  const [page, setPage] = useState(0),
    root = useRef<HTMLDivElement>(null);
  const cats = full
    ? categories.slice(page * 8, page * 8 + 8)
    : [categories[14], categories[8], categories[2], categories[7]];
  return (
    <section
      className={
        full ? "section cream categories allCats" : "section cream categories"
      }
    >
      <div className="wrap" ref={root}>
        <div className={full ? "split" : ""}>
          <div data-reveal className={"heading" + (full ? " left" : "")}>
            <h2>Discover Our Food Category</h2>
            <p>
              From the first plate of dim sums to the last spoonful of tiramisu,
              explore the flavours of ZYXX and find a dish for your next visit
              to Sector 67.
            </p>
          </div>
          {full && (
            <Button variant="outline" href="/menu/">
              Explore Full Menu
            </Button>
          )}
        </div>
        <div className="categoryGrid" data-reveal data-stagger>
          {cats.map((c) => (
            <a key={c.slug} href={"/food-categories/" + c.slug + "/"}>
              <Frame
                img={categoryPhotos[categories.indexOf(c)]}
                label={c.name}
              />
              <h5>{c.name}</h5>
              <p>{c.items.length} Items</p>
            </a>
          ))}
        </div>
        {full ? (
          <Pager
            count={Math.ceil(categories.length / 8)}
            current={page}
            onChange={(i) => {
              setPage(i);
              root.current?.scrollIntoView();
            }}
          />
        ) : (
          <div className="centerAction">
            <Button variant="outline" href="/food-categories/">
              Explore Other Categories
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
export function Deals() {
  return (
    <section className="section promos">
      <div className="wrap" data-reveal data-stagger>
        {[
          [
            "Time to Celebrate",
            "Plan a birthday, reunion or dinner with friends.",
            "/contact-us/",
            "flavours",
          ],
          [
            "Signature Plates to Share",
            "Explore six signature dishes from our kitchen.",
            "/food-categories/signature-dishes/",
            "grill",
          ],
        ].map(([title, text, href, style], i) => (
          <div className={style} key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
            <Button small variant="light" href={href}>
              {i ? "Explore Menu" : "Contact Us"}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
export function DishList({
  mode = "home",
  category,
  item,
}: {
  mode?: "home" | "menu" | "category" | "related";
  category?: MenuCategory;
  item?: string;
}) {
  const [page, setPage] = useState(0),
    root = useRef<HTMLDivElement>(null);
  const menu = mode === "menu",
    home = mode === "home",
    related = mode === "related";
  const items = related
    ? dishes
        .filter((d) => d.group === category?.slug && d.slug !== item)
        .concat(dishes.filter((d) => d.group !== category?.slug))
        .slice(0, 3)
    : category
      ? dishes.filter((d) => d.group === category.slug)
      : home
        ? dishes.slice(0, 6)
        : dishes;
  return (
    <section className={"section charcoal dishes " + mode}>
      <div className="wrap" ref={root}>
        <div className="split">
          <Heading
            title={
              home
                ? "Signature Dishes From ZYXX"
                : menu
                  ? "Find Your Favourite Flavour"
                  : related
                    ? "You May Also Like"
                    : category?.name || "Our Menu"
            }
            left
            description={
              home || menu
                ? "Explore our menu of global favourites, Indian grills and contemporary creations, with prices from the ZYXX food menu."
                : undefined
            }
          />
          {home ? (
            <Button href="/menu/" variant="light">
              Browse More Dishes
            </Button>
          ) : (
            <Button href={menu ? r.menuPDF : "/menu/"} variant="light">
              {menu ? "Food Menu PDF" : "Explore Full Menu"}
            </Button>
          )}
        </div>
        <div className="dishGrid" data-reveal data-stagger>
          {items.slice(page * 9, page * 9 + 9).map((d) => (
            <a key={d.slug} href={"/food-item/" + d.slug + "/"}>
              <Frame label={d.name} img={d.img} />
              <div className="price">
                <h5>{d.price}</h5>
                <span>{d.category}</span>
              </div>
              <div>
                <h5>{d.name}</h5>
                <p>
                  {d.description ||
                    "Please ask the team about ingredients and preparation."}
                </p>
              </div>
            </a>
          ))}
        </div>
        <Pager
          count={Math.ceil(items.length / 9)}
          current={page}
          onChange={(i) => {
            setPage(i);
            root.current?.scrollIntoView();
          }}
        />
      </div>
    </section>
  );
}
export function Menu() {
  return (
    <>
      <section className="menuHero dark">
        <div className="wrap">
          <div data-enter>
            <h1 className="display">
              From Mezze to Mains, Discover the ZYXX Food Menu
            </h1>
            <p>{r.description}</p>
          </div>
          <div data-enter>
            <img
              src="/platter.webp"
              alt="Illustrative selection of international dishes"
            />
            <Badge menu />
          </div>
        </div>
      </section>
      <Deals />
      <DishList mode="menu" />
      <Gallery />
      <Reviews />
      <FAQ />
    </>
  );
}
export function CategoryPage({ slug }: { slug?: string }) {
  const c = categories.find((x) => x.slug === slug);
  return (
    <>
      <section
        className={c ? "banner dark singleBanner" : "banner dark allBanner"}
      >
        <div className="wrap" data-enter>
          <h1 className="display">
            {c?.name || "From Starters to Sweets – Explore It All"}
          </h1>
          <p>
            {c
              ? "Browse the " +
                c.name.toLowerCase() +
                " on our food menu. For details about ingredients, portion sizes or allergies, please speak with our team before ordering."
              : "Find something to share, choose a main course or head straight for dessert. Explore our menu of Indian, Asian, Italian and Mediterranean favourites by category."}
          </p>
        </div>
      </section>
      {c ? <DishList category={c} mode="category" /> : <Categories full />}
      <Reviews />
      <FAQ />
    </>
  );
}
export function Dish({ slug }: { slug: string }) {
  const d = dishes.find((d) => d.slug === slug)!,
    cat = categories.find((c) => c.slug === d.group)!;
  return (
    <>
      <section className="dishHero dark">
        <div className="wrap">
          <div data-enter>
            <h1>{d.name}</h1>
            <a href={"/food-categories/" + d.group + "/"}>{cat.name}</a>
            <a href={r.menuPDF}>Food menu PDF ↗</a>
          </div>
          <div className="dishView" data-enter>
            <div
              style={{
                backgroundImage:
                  "linear-gradient(#060709 0%,#111418c9 48%,transparent),url(" +
                  photo(d.img) +
                  ")",
              }}
            >
              <h4>On the Menu</h4>
              {d.description
                .split(",")
                .slice(0, 4)
                .map(
                  (t) =>
                    t.trim() && (
                      <p key={t}>
                        <Check size={16} />
                        {t.trim()}
                      </p>
                    ),
                )}
              <h4>{d.price}</h4>
            </div>
            <img
              src={photo(d.img)}
              alt={"Illustrative " + d.img + " photograph"}
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap foodBody">
          <div data-reveal>
            <h4>Overview</h4>
            <p>
              {d.name} is part of the {cat.name.toLowerCase()} selection at ZYXX
              Kitchen &amp; Bar.{" "}
              {d.description
                ? d.description + "."
                : "Ask our team about this dish when you visit."}
            </p>
            <h5>Menu price</h5>
            <p>
              {d.price}. Where a dish comes in several options, prices follow
              the order shown in its name. The printed menu lists applicable
              government taxes and a 10% service charge.
            </p>
            <h4>From the ZYXX Kitchen</h4>
            <p>
              Our menu brings the flavours of the Middle East and Mediterranean
              together with Asian and progressive Indian cuisine. Explore the
              other dishes in this part of the menu.
            </p>
            <div className="relatedLinks">
              {cat.items
                .filter((i) => i.slug !== slug)
                .slice(0, 4)
                .map((i) => (
                  <a key={i.slug} href={"/food-item/" + i.slug + "/"}>
                    {i.name}
                    <span>{i.price}</span>
                  </a>
                ))}
            </div>
            <h4>Before You Order</h4>
            <p>
              Please let your server know about any allergies. Contact our team
              if you need help checking ingredients or choosing dishes for your
              table.
            </p>
            <h4>Plan Your Visit</h4>
            <p>
              {r.address}. We’re open from noon to midnight. Call{" "}
              {r.phones.join(" or ")} for reservations, private events and party
              bookings.
            </p>
            <div className="foodActions cream">
              <p>{d.name}</p>
              <h5>Talk to our team about your visit to ZYXX.</h5>
              <Button href="/contact-us/">Contact Us</Button>
              <a href={r.menuPDF}>Full food menu ↗</a>
            </div>
          </div>
          <aside data-reveal>
            {[
              ["dining", "A Table at ZYXX", "/contact-us/"],
              ["cocktail", "Signature Drinks & Music", r.instagram],
            ].map(([img, title, href]) => (
              <a
                key={img}
                href={href}
                style={{
                  backgroundImage:
                    "linear-gradient(#000b, transparent),url(" +
                    photo(img) +
                    ")",
                }}
              >
                <h4>{title}</h4>
                <p>ZYXX Kitchen &amp; Bar · Sector 67</p>
              </a>
            ))}
          </aside>
        </div>
      </section>
      <DishList mode="related" category={cat} item={slug} />
    </>
  );
}
