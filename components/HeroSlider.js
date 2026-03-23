"use client";
import { useEffect, useState } from "react";

export default function HeroSlider() {
  const slides = [
    {
      title: "Grow Your Business With Cooffiz",
      text: "We build modern websites and mobile apps."
    },
    {
      title: "Best Web Development Company",
      text: "We create fast and responsive websites."
    },
    {
      title: "SEO Services For Your Business",
      text: "Rank your website on Google."
    }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{slides[index].title}</h1>
        <p>{slides[index].text}</p>
        <a href="/contact" className="btn">Get Started</a>
      </div>
    </section>
  );
}