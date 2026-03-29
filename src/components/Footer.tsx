export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">
        © {new Date().getFullYear()} <span>Portfolio</span>. Built with React & TypeScript.
      </p>
    </footer>
  )
}
