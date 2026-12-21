import type { ReactNode } from "react";
import { Shell } from "./Shell";
import { reservationUrl } from "../data/restaurant";

export default function MenuLayout({ drinks = false, children }: {
  drinks?: boolean; children: ReactNode;
}) {
  const label = drinks ? "Beverage" : "Food";
  return <Shell title={label + " Menu"}>
    <section className="menu-page">
      <small>ZYXX Kitchen &amp; Bar</small>
      <h1>{label} <em>Menu</em></h1>
      <div className="menu-bar">
        <div className="menu-switch">
          <a href="/menu/" aria-current={!drinks ? "page" : undefined}>Food</a>
          <a href="/drinks/" aria-current={drinks ? "page" : undefined}>Beverages</a>
        </div>
      </div>
      {children}
      <a className="btn gold" href={reservationUrl} target="_blank" rel="noopener noreferrer">Reserve a table on WhatsApp ↗</a>
    </section>
  </Shell>;
}
