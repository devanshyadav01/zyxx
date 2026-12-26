import MenuViewer from "../components/MenuViewer";

const sections = [
  "ZYXX Icons", "Signature cocktails", "Classic cocktails", "Energy zone & dessert cocktails",
  "Mojitos & bubble cocktails", "Party cocktails & fusion", "Seasonal cocktails & shots",
  "Whisky collection", "Whisky selection", "Tequila & liqueurs", "Rum, brandy, vodka & gin",
  "Champagne & wine", "Beer & draught beer", "Signature mocktails", "Shakes & smoothies",
  "Coffee & tea", "Soft beverages & energy drinks"
];

export default function Drinks() {
  return <MenuViewer drinks sections={sections} />;
}
