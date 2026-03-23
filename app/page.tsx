import HeroSlider from "../components/HeroSlider";

export default function Home() {
  return (
    <main>
      <HeroSlider />

      <section className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="card">
            <h3>Web Development</h3>
            <p>Fast, modern and responsive websites.</p>
          </div>
          <div className="card">
            <h3>App Development</h3>
            <p>Android & iOS mobile applications.</p>
          </div>
          <div className="card">
            <h3>SEO Optimization</h3>
            <p>Rank your business on Google.</p>
          </div>
        </div>
      </section>

      <section className="about">
        <h2>Why Choose Cooffiz?</h2>
        <p>
          We help businesses grow with modern websites, mobile apps, and SEO services.
          Our team focuses on performance, SEO, and user-friendly design to deliver the best results.
        </p>
      </section>
    </main>
  );
}