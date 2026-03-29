import { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import Modal from './Modal'

type ContactValues = { sender: string; message: string };

export default function ContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState({ sender: '', message: '' });

  const { register, handleSubmit, reset } = useForm<ContactValues>();

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setSubmittedData(data);
    setIsModalOpen(true);
    reset(); // Clear form after submission
  };

  return (
    <section className="contact-section">
      <div className="section__header">
        <span className="section__label">Get in Touch</span>
        <h2 className="section__title">Contact Me</h2>
        <p className="section__subtitle">
          Have a question or want to work together? Drop me a message!
        </p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="sender">Sender Name</label>
          <input
            {...register("sender", { required: true })}
            type="text"
            id="sender"
            className="form-input"
            placeholder="Enter your name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            {...register("message", { required: true })}
            id="message"
            className="form-textarea"
            placeholder="Write your message..."
          />
        </div>
        <button type="submit" className="btn-submit">
          Send Message ✨
        </button>
      </form>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        sender={submittedData.sender}
        message={submittedData.message}
      />
    </section>
  )
}
