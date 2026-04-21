import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h2>About ShopEasy</h2>
        <p>
          ShopEasy brings a polished online shopping experience to your fingertips. We focus on clean design, transparent product browsing, and a fast checkout flow for shoppers who value clarity and convenience.
        </p>
      </section>

      <div className="about-content">
        <div className="about-text">
          <h3>Who we are</h3>
          <p>
            ShopEasy is built to help shoppers discover quality products with confidence. Every item is presented with concise details, friendly visuals, and an intuitive layout so customers can move from browsing to buying without friction.
          </p>
          <p>
            Our goal is to combine modern UI principles with a lightweight store experience, making it simple to compare products and complete purchases effortlessly.
          </p>
        </div>

        <aside className="about-stats">
          <div className="stat-item">
            <span className="stat-label">Curated products</span>
            <strong className="stat-value">500+</strong>
          </div>
          <div className="stat-item">
            <span className="stat-label">Fast browsing</span>
            <strong className="stat-value">Instant</strong>
          </div>
          <div className="stat-item">
            <span className="stat-label">Secure experience</span>
            <strong className="stat-value">Reliable</strong>
          </div>
          <div className="stat-item">
            <span className="stat-label">Built with</span>
            <strong className="stat-value">React</strong>
          </div>
        </aside>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h3>Our vision</h3>
          <p>
            To make online shopping feel effortless by presenting products in a thoughtful, user-first interface. Every design decision is intended to reduce clutter and help shoppers focus on what matters.
          </p>
        </article>

        <article className="about-card">
          <h3>What we offer</h3>
          <p>
            A clean storefront with product highlights, easy add-to-cart actions, and a clear navigation experience. Everything is designed to keep the shopping journey smooth from start to finish.
          </p>
        </article>

        <article className="about-card">
          <h3>Why choose ShopEasy</h3>
          <p>
            Because it delivers a simple, effective interface backed by responsive performance. ShopEasy is ideal for users who want a modern shopping app without unnecessary complexity.
          </p>
        </article>
      </div>
    </div>
  );
};

export default About;
