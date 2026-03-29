import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="not-found">
        <div className="not-found__code">404</div>
        <h2 className="not-found__title">Page Not Found</h2>
        <p className="not-found__text">
          The page you're looking for doesn't exist or has been moved to a
          different location.
        </p>
        <Link to="/" className="not-found__link">
          ← Back to Home
        </Link>
      </div>
      <Footer />
    </div>
  )
}
