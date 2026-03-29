// Modal component for form submission

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  sender: string;
  message: string;
}

export default function Modal({ isOpen, onClose, sender, message }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <span className="modal-badge">✨ Message Sent!</span>
          <h2 className="modal-title">Thank you, {sender}!</h2>
        </div>
        <div className="modal-body">
          <p className="modal-label">Your message:</p>
          <div className="modal-message">
            "{message}"
          </div>
          <p className="modal-footer-text">
            I'll get back to you as soon as possible. Have a lovely day! 🌸
          </p>
        </div>
        <button className="modal-btn" onClick={onClose}>
          Close ✨
        </button>
      </div>
    </div>
  );
}
