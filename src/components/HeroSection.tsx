import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__content animate-in">
        <span className="hero__badge">✨ Welcome to my portfolio</span>
        <h1 className="hero__title">
          Hi, I'm <br />
          <span className="hero__name-wrapper">
            <span>Xyrylle Claire L. Matiga</span>
          </span>
        </h1>
        <p className="hero__subtitle">
          A passionate 3rd year BSIT student and developer crafting modern web experiences.
          Currently studying at Lyceum of Alabang.
        </p>
        <Link to="/contact" className="hero__cta">
          Get In Touch ✨
        </Link>
      </div>
    </section>
  )
}
