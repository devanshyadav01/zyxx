import { useState } from "react";
import { categories } from "../data/menu";
import MenuLayout from "../components/MenuLayout";

export default function FoodMenu() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const term = query.trim().toLowerCase();
  const groups = categories.filter(c => !category || c.slug === category)
    .map(c => ({ ...c, items: c.items.filter(item =>
      [c.name, item.name, item.description].join(" ").toLowerCase().includes(term)
    )})).filter(c => c.items.length);
  return <MenuLayout>
    <div className="menu-tools">
      <input type="search" aria-label="Search food menu" value={query}
        placeholder="Search dishes or ingredients" onChange={e => setQuery(e.target.value)} />
      <select aria-label="Food category" value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
    </div>
    <div className="results" aria-live="polite">
      {groups.length ? groups.reduce((n,c) => n + c.items.length, 0) + " dishes" : "No dishes match your search."}
      {(query || category) && <button onClick={() => {setQuery("");setCategory("");}}>Clear filters</button>}
    </div>
    {groups.map(c => <div className="dish-group" key={c.slug}>
      <h2>{c.name}</h2>
      <div className="dish-list">{c.items.map(d => <a key={d.slug} href={"/food-item/"+d.slug+"/"}>
        <strong>{d.name}</strong><span>{d.price}</span>
        {d.description && <p>{d.description}</p>}
      </a>)}</div>
    </div>)}
  </MenuLayout>;
}
