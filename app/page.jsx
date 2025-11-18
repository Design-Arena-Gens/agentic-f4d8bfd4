import LogoMark from "../components/LogoMark";

const palette = [
  { name: "Rouge Flame", hex: "#ff4458" },
  { name: "Velvet Wine", hex: "#c91a3a" },
  { name: "Dusk Noir", hex: "#06050b" },
  { name: "Porcelain Blush", hex: "#fff8f8" }
];

const typography = [
  { name: "Display", family: '"Playfair Display", serif', usage: "Primary logotype" },
  { name: "Sans Accent", family: '"Inter", sans-serif', usage: "Supporting text" }
];

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Rouge &amp; Noire</p>
          <h1>Luxurious duality in a single emblem.</h1>
          <p className="subcopy">
            A refined monogram balancing the warmth of rouge with the mysterious allure of noir.
            Designed for premium experiences, fine hospitality, or boutique fashion houses.
          </p>
        </div>
        <div className="hero__visual">
          <LogoMark variant="primary" />
        </div>
      </section>

      <section className="alt-showcase">
        <div className="alt-showcase__card">
          <div className="alt-showcase__inner">
            <LogoMark variant="alt" />
          </div>
          <p className="alt-showcase__caption">Soft Rouge variant for light surfaces</p>
        </div>
        <div className="alt-showcase__card alt-showcase__card--dark">
          <div className="alt-showcase__inner">
            <LogoMark variant="primary" />
          </div>
          <p className="alt-showcase__caption">Midnight Rouge variant for dark surfaces</p>
        </div>
      </section>

      <section className="details">
        <div className="details__panel">
          <h2>Color Story</h2>
          <p>The palette balances passion, confidence, and intrigue.</p>
          <ul className="palette">
            {palette.map((color) => (
              <li key={color.name} style={{ "--swatch": color.hex }}>
                <span className="palette__swatch" aria-hidden="true" />
                <span className="palette__meta">
                  <strong>{color.name}</strong>
                  <code>{color.hex}</code>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="details__panel">
          <h2>Typography</h2>
          <p>Pairing a timeless serif with a modern sans for adaptability.</p>
          <ul className="typography">
            {typography.map((face) => (
              <li key={face.name} style={{ fontFamily: face.family }}>
                <span className="typography__name">{face.name}</span>
                <span className="typography__usage">{face.usage}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta">
        <div className="cta__card">
          <h3>Export Ready</h3>
          <p>
            The SVG artwork above is resolution-independent. Right-click the logo and choose{" "}
            <span className="cta__highlight">Save As</span> to download for immediate use.
          </p>
        </div>
      </section>
    </main>
  );
}
