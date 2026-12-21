import { useState } from "react";
import MenuLayout from "../components/MenuLayout";

const sections = [
  "ZYXX Icons", "Signature cocktails", "Classic cocktails", "Energy zone & dessert cocktails",
  "Mojitos & bubble cocktails", "Party cocktails & fusion", "Seasonal cocktails & shots",
  "Whisky collection", "Whisky selection", "Tequila & liqueurs", "Rum, brandy, vodka & gin",
  "Champagne & wine", "Beer & draught beer", "Signature mocktails", "Shakes & smoothies",
  "Coffee & tea", "Soft beverages & energy drinks"
];

export default function Drinks() {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  function change(index: number) {
    setPage(index);
    setZoom(false);
  }
  return <MenuLayout drinks>
    <div className="drink-controls">
      <select aria-label="Beverage category" value={page} onChange={e => change(Number(e.target.value))}>
        {sections.map((s,i) => <option value={i} key={s}>{s}</option>)}
      </select>
      <div>
        <button aria-label="Previous beverage page" disabled={!page} onClick={() => change(page-1)}>←</button>
        <output>{page+1} / {sections.length}</output>
        <button aria-label="Next beverage page" disabled={page===sections.length-1} onClick={() => change(page+1)}>→</button>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Fit page" : "Zoom in"}</button>
      </div>
    </div>
    <div key={page} className={"drink-sheet"+(zoom ? " enlarged" : "")}>
      <img src={"/beverages/"+(page+3)+".webp"} width="1450" height="1450" alt={sections[page]+" menu and prices"} />
    </div>
  </MenuLayout>;
}
