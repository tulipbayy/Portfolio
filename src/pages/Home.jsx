import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero page-transition">
      <div className="hero-copy">
        <p className="eyebrow">She/Her · Astana to Smith College</p>
        <h1>Bayansulu Tulepbayeva builds thoughtful, human-centered technology.</h1>
        <p className="hero-text">
          I am a junior at Smith College double-majoring in Computer Science and
          Statistical & Data Sciences, passionate about ethical tools, creative
          applications, mobile platforms, and data-driven products that help people.
        </p>
        <div className="hero-actions">
          <Link className="button primary" to="/projects">
            View Projects
          </Link>
          <Link className="button secondary" to="/contact">
            Contact Me
          </Link>
        </div>
      </div>

      <div className="hero-visual" aria-label="Illustrated avatar">
        <img src="/headshot.jpg" alt="Illustrated headshot for Bayansulu Tulepbayeva" />
        <div className="quick-stats" aria-label="Portfolio highlights">
          <span>
            <strong>Smith</strong>
            College
          </span>
          <span>
            <strong>CS + SDS</strong>
            Double Major
          </span>
          <span>
            <strong>CRM</strong>
            Intern
          </span>
        </div>
      </div>
    </section>
  );
}
