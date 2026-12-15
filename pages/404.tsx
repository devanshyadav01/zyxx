import { Button } from "../components/Shared";
import { Shell } from "../components/Shell";
export default function Missing() {
  return (
    <Shell title="Page not found" path="/404/" cta={false}>
      <section className="pattern missing">
        <div className="wrap">
          <div className="errorArt" aria-hidden>
            4<img src="/photos/pizza.webp" alt="" />4
          </div>
          <h1>Oops! This Page Got Burnt</h1>
          <p>
            This page is off the menu. Head home or explore the food at ZYXX
            Kitchen &amp; Bar to find something to share.
          </p>
          <Button href="/">Go to Home</Button>
          <Button href="/menu/" variant="outline">
            Explore Menu
          </Button>
        </div>
      </section>
    </Shell>
  );
}
