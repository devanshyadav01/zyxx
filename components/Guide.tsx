import { Button } from "./Shared";
const colors = [
  ["#ffffff", "#111418", "#ffe100"],
  ["#ffeb51", "#fff49d", "#fffce4", "#494b4d"],
  ["#88898b", "#a0a1a3", "#cfd0d1", "#e7e7e8", "#f3f3f3"],
];
const samples: [string, number[], number[]][] = [
  [
    "Headline",
    [64, 56, 48, 40, 32, 24, 24, 20],
    [500, 600, 600, 600, 600, 500, 400, 600],
  ],
  ["Body-L", [18], [400]],
  ["Body-R", [16, 16, 16], [600, 500, 400]],
  ["Body-S", [14, 14, 14], [700, 500, 400]],
];
export default function Guide() {
  return (
    <div className="brandGuide">
      <section className="section wrap guideIntro">
        <h1>ZYXX Style Guide — Kitchen &amp; Bar</h1>
        <p>The ZYXX Kitchen &amp; Bar logo, colours, typography and buttons.</p>
        <h2>Logo</h2>
        <div className="brandMarks">
          {["logo", "logo-dark", "mark", "stacked"].map((k) => (
            <img key={k} src={"/brand/" + k + ".svg"} alt={"ZYXX " + k} />
          ))}
        </div>
      </section>
      <section className="section wrap palette">
        <h2>Color Palette</h2>
        {colors.map((row) => (
          <div key={row[0]}>
            {row.map((color) => (
              <div key={color}>
                <div style={{ backgroundColor: color }} />
                {color.toUpperCase()}
              </div>
            ))}
          </div>
        ))}
      </section>
      <section className="section wrap specimens">
        <h2>Typography</h2>
        {samples.map(([name, sizes, weights], i) => (
          <div key={name}>
            <div className="cream">
              <h3>{name}</h3>
              <p>{i ? "Figtree" : "Oswald"}</p>
            </div>
            <div className="specRow">
              <h5>Size</h5>
              {!i && <h5>Class</h5>}
              <h5>Line Height</h5>
              <h5>Weight</h5>
              <h5>Sample</h5>
            </div>
            {sizes.map((size, j) => (
              <div className="specRow" key={j}>
                <span>{size}px</span>
                {!i && (
                  <span>
                    {["D2", "H1", "H2", "H3", "H4", "H5", "H5", "H6"][j]}
                  </span>
                )}
                <span>{i ? "150%" : j === 6 ? "140%" : "120%"}</span>
                <span>{weights[j]}</span>
                <span
                  style={{
                    fontFamily: i ? "var(--body)" : "var(--head)",
                    fontSize: size,
                    fontWeight: weights[j],
                    lineHeight: i ? 1.5 : 1.2,
                  }}
                >
                  ZYXX
                </span>
              </div>
            ))}
          </div>
        ))}
      </section>
      <section className="section cream">
        <div className="wrap">
          <h2>Button &amp; Input Field</h2>
          <div className="controlSamples">
            <div>
              {(["yellow", "outline", "light", "dark"] as const).map((k) => (
                <Button key={k} variant={k} href="/menu/">
                  Explore Menu
                </Button>
              ))}
            </div>
            <div>
              <label>
                Your Name
                <input placeholder="Enter your name" />
              </label>
              <label>
                Your Email
                <input type="email" placeholder="Enter your email" />
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
