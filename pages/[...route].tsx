import { reservationUrl } from "../data/restaurant";
import Head from "next/head";
import type { GetStaticPaths, GetStaticProps } from "next";
import { Shell } from "../components/Shell";
import { categories, type MenuCategory, type MenuItem } from "../data/menu";
import links from "../data/links.json";

type Entry = { name: string; href: string; price?: string };
type Props = { section: string } | { title: string; back: Entry; entries: Entry[]; dish?: MenuItem };
const categoryLink = (c: MenuCategory) => ({ name: c.name, href: "/food-categories/" + c.slug + "/" });
const dishLink = (d: MenuItem) => ({ name: d.name, href: "/food-item/" + d.slug + "/", price: d.price });

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = ["food-categories", ...Object.keys(links)];
  for (const c of categories) {
    paths.push("food-categories/" + c.slug, ...c.items.map(d => "food-item/" + d.slug));
  }
  return { paths: paths.map(path => ({ params: { route: path.split("/") } })), fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const route = params!.route as string[];
  const section = (links as Record<string, string>)[route.join("/")];
  if (section) return { props: { section } };
  const back = { name: "Food & Drinks", href: "/#menus" };
  if (route.length === 1) return { props: { title: "Food Menu", back, entries: categories.map(categoryLink) } };
  for (const c of categories) {
    if (route[0] === "food-categories" && c.slug === route[1]) {
      return { props: { title: c.name, back: { name: "Food Menu", href: "/menu/" }, entries: c.items.map(dishLink) } };
    }
    const dish = c.items.find(d => d.slug === route[1]);
    if (route[0] === "food-item" && dish) return { props: { title: dish.name, back: categoryLink(c), entries: [], dish } };
  }
  return { notFound: true };
};

export default function Page(props: Props) {
  if ("section" in props) {
    const url = "/#" + props.section;
    return <><Head><meta httpEquiv="refresh" content={"0;url=" + url} /><title>ZYXX Kitchen &amp; Bar</title></Head>
      <a href={url}>ZYXX Kitchen &amp; Bar</a></>;
  }
  const { title, back, entries, dish } = props;
  return <Shell title={title}><section className="catalogue">
    <a className="link" href={back.href}>← {back.name}</a>
    <h1>{title}</h1>
    {dish && <><p>{dish.description}</p><h3 className="prices">{dish.price}</h3></>}
    <ul>{entries.map(item => <li key={item.href}><a href={item.href}>
      {item.name}{item.price && <span>{item.price}</span>}</a></li>)}</ul>
    <a className="link" href="/menu/">Browse food menu</a>
    <a className="link" href="/drinks/">Browse beverage menu</a>
    <a className="btn gold" href={reservationUrl} target="_blank" rel="noopener noreferrer">Reserve a table</a>
  </section></Shell>;
}
