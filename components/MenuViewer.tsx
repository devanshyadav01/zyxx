import { useState } from "react";
import MenuLayout from "./MenuLayout";

// Both sets of menu pages begin after the cover and introduction.
export default function MenuViewer({ sections, drinks = false }: {
  sections: string[];
  drinks?: boolean;
}) {
  const label = drinks ? "Beverage" : "Food";
  const folder = drinks ? "beverages" : "food";
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  function change(index: number) {
    setPage(index);
    setZoom(false);
  }
  return <MenuLayout drinks={drinks}>
    <div className="drink-controls">
      <select aria-label={label+" category"} value={page} onChange={e => change(Number(e.target.value))}>
        {sections.map((s,i) => <option value={i} key={s}>{s}</option>)}
      </select>
      <div>
        <button aria-label={"Previous "+label.toLowerCase()+" page"} disabled={!page} onClick={() => change(page-1)}>←</button>
        <output>{page+1} / {sections.length}</output>
        <button aria-label={"Next "+label.toLowerCase()+" page"} disabled={page===sections.length-1} onClick={() => change(page+1)}>→</button>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Fit page" : "Zoom in"}</button>
      </div>
    </div>
    <div key={page} className={"drink-sheet"+(zoom ? " enlarged" : "")}>
      <img src={"/"+folder+"/"+(page+3)+".webp"} width={drinks ? 1450 : 1415} height={drinks ? 1450 : 2000} alt={sections[page]+" menu and prices"} />
    </div>
  </MenuLayout>;
}
