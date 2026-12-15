import Guide from "../components/Guide";
import { GetStaticPaths, GetStaticProps } from "next";
import { Shell } from "../components/Shell";
import { Button, FAQ, Reviews } from "../components/Shared";
import { Menu, CategoryPage, Dish, dishes } from "../components/Food";
import { About, Contact, Blog, Article, articles } from "../components/Info";
import { categories } from "../data/menu";
import { restaurant as r } from "../data/restaurant";
const titles: Record<string, string> = {
  menu: "Food Menu",
  "food-categories": "Food Categories",
  about: "About ZYXX",
  blog: "Food Stories",
  "contact-us": "Contact Us",
  "terms-conditions": "Terms & Conditions",
  "privacy-policy": "Privacy Policy",
  "style-guide": "Style Guide",
};
export const getStaticPaths: GetStaticPaths = async () => ({
  fallback: false,
  paths: [
    ...Object.keys(titles),
    ...categories.map((c) => "food-categories/" + c.slug),
    ...dishes.map((d) => "food-item/" + d.slug),
    ...articles.map((a) => "blogs/" + a.slug),
  ].map((s) => ({ params: { route: s.split("/") } })),
});
export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { route: params!.route },
});
function InfoPage({ name }: { name: string }) {
  if (name === "style-guide") return <Guide />;
  return (
    <>
      <section className="section wrap legal">
        <h1>{titles[name]} – ZYXX</h1>
        {name === "privacy-policy" ? (
          <>
            <h2>Information you share</h2>
            <p>
              The contact and updates forms prepare a draft in your email app.
              Nothing reaches the restaurant until you send that email. Only
              include details you want to share with the team.
            </p>
            <h4>External services</h4>
            <p>
              Instagram, Google Maps and Zomato have their own privacy
              practices. The contact page also loads a Google map.
            </p>
            <h4>Privacy enquiries</h4>
            <p>
              Contact <a href={"mailto:" + r.email}>{r.email}</a> about your
              information or to stop receiving updates.
            </p>
          </>
        ) : (
          <>
            <h2>Visiting ZYXX</h2>
            <p>
              Contact the restaurant to confirm table availability, events and
              opening hours. Your table is confirmed when the team accepts your
              booking.
            </p>
            <h4>Food and pricing</h4>
            <p>
              Prices are in Indian rupees. Please check current prices, taxes,
              service charges and availability before ordering. Photos are
              illustrative. Tell your server about allergies or dietary needs.
            </p>
            <h4>Contact</h4>
            <p>
              {r.address} · <a href={"tel:+91" + r.phones[0]}>{r.phones[0]}</a>
            </p>
          </>
        )}
      </section>
    </>
  );
}
export default function Page({ route }: { route: string[] }) {
  const [name, slug] = route;
  const record =
    name === "food-item"
      ? dishes.find((d) => d.slug === slug)
      : name === "blogs"
        ? articles.find((a) => a.slug === slug)
        : categories.find((c) => c.slug === slug);
  return (
    <Shell
      title={record?.name || titles[name]}
      path={"/" + route.join("/") + "/"}
      description={
        record && "description" in record && record.description
          ? record.description
          : r.description
      }
      cta={
        !["terms-conditions", "privacy-policy", "style-guide"].includes(name)
      }
    >
      {name === "menu" ? (
        <Menu />
      ) : name === "food-categories" ? (
        <CategoryPage slug={slug} />
      ) : name === "food-item" ? (
        <>
          <Dish slug={slug} />
          <Reviews />
          <FAQ />
        </>
      ) : name === "about" ? (
        <About />
      ) : name === "blog" ? (
        <Blog />
      ) : name === "blogs" ? (
        <Article slug={slug} />
      ) : name === "contact-us" ? (
        <Contact />
      ) : (
        <InfoPage name={name} />
      )}
    </Shell>
  );
}
