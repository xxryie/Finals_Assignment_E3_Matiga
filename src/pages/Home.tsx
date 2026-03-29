import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <HeroSection />
      <section className="section">
        <div className="container">
          <div className="section__header">
            <span className="section__label">What I Do</span>
            <h1 className="section__title">Featured Work</h1>
            <p className="section__subtitle">
              Here are some of the things I'm passionate about
            </p>
          </div>
          <div className="cards-grid">
            <div className="card animate-in animate-in-delay-1">
              <div className="card__icon">🎨</div>
              <h3 className="card__title">UI/UX Design</h3>
              <p className="card__text">
                Creating beautiful, intuitive interfaces that users love to interact with.
              </p>
            </div>
            <div className="card animate-in animate-in-delay-2">
              <div className="card__icon">⚛️</div>
              <h3 className="card__title">React Development</h3>
              <p className="card__text">
                Building performant, scalable web applications with modern React patterns.
              </p>
            </div>
            <div className="card animate-in animate-in-delay-3">
              <div className="card__icon">🔧</div>
              <h3 className="card__title">Backend APIs</h3>
              <p className="card__text">
                Designing robust RESTful APIs with .NET Core and other modern frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
