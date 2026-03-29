export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="section__header">
        <span className="section__label">Get in Touch</span>
        <h2 className="section__title">Contact Me</h2>
        <p className="section__subtitle">
          Have a question or want to work together? Drop me a message!
        </p>
      </div>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="sender">Sender Name</label>
          <input
            type="text"
            id="sender"
            className="form-input"
            placeholder="Enter your name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            className="form-textarea"
            placeholder="Write your message..."
          />
        </div>
        <button type="submit" className="btn-submit">
          Send Message →
        </button>
      </form>
    </section>
  )
}
