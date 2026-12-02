import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-tag">TRENDY TREASURES</p>
        <h1>
          Elevate Your Look
          <br />
          <span className="highlight">With Every Click.</span>
          <br />
          Shop Today
        </h1>
        <p className="hero-sub">
          Fresh styles for men, women and kids, delivered to your door.
        </p>
        <Link href="/products" className="btn-shop">SHOP NOW</Link>
      </div>

      <div className="hero-image">
        {/* Your own photo: put hero.jpg in /public and replace the line below with
            <img src="/hero.jpg" alt="Happy shopper" /> */}
        <span className="hero-emoji">🛍️</span>
      </div>
    </section>
  );
}