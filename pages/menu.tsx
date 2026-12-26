import MenuViewer from "../components/MenuViewer";

const sections = [
  "Signature dishes & soups", "Salads, dim sum & bao",
  "Small plates · I", "Small plates · II", "Sushi rolls & sharing boards",
  "Pizzas, pasta & risotto", "Vegetarian mains", "Non-vegetarian mains",
  "Rice, noodles & biryani", "Indian breads & desserts"
];

export default function FoodMenu() {
  return <MenuViewer sections={sections} />;
}
