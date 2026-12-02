import { Link } from 'react-router';
import { useLanguage } from '../hooks/useLanguage';
import { landingCopy } from '../content/landing';
import ComputationalCore from './landing/ComputationalCore';

export default function Hero() {
  const { lang } = useLanguage();
  const c = landingCopy[lang];
  return (
    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="hero-composition">
        <div className="hero-copy">
          <p className="landing-micro hero-eyebrow">{c.atlas}</p>
          <h1 id="landing-title" className="hero-title">
            {c.title.map((line, i) => <span className={`hero-line hero-line-${i}`} key={i}><span>{line}</span></span>)}
          </h1>
          <div className="hero-intro">
            <p>{c.intro}</p>
            <div className="hero-actions">
              <Link className="landing-button" to="/learn">{c.start}<span aria-hidden="true">↗</span></Link>
              <a className="landing-text-link" href="#modules">{c.modules}</a>
            </div>
          </div>
        </div>
        <figure className="hero-instrument">
          <div className="hero-artboard" id="landing-core">
            <ComputationalCore />
          </div>
          <figcaption className="landing-micro hero-instrument-label">{c.artifact}</figcaption>
        </figure>
      </div>
      <div className="hero-baseline landing-micro">
        <a href="#idea"><span aria-hidden="true">↓</span><span>{c.scroll}</span></a>
        <span>TECH ACADEMY / 2026</span>
      </div>
    </section>
  );
}
