import { useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Message from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )

    window.location.href =
      `mailto:sandhyajs2025@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-wrapper">

        <div className="contact-topbar">
          <span className="contact-logo">S.</span>
          <span>LET'S CONNECT</span>
          <span>06 — CONTACT</span>
        </div>

        <div className="contact-main">

          {/* LEFT */}
          <div className="contact-left">

            <div className="contact-small-label">
              <span className="contact-label-dot" />
              OPEN TO OPPORTUNITIES
            </div>

            <h2 className="contact-heading">
              Let's
              <br />
              <span>talk.</span>
            </h2>

            <p className="contact-description">
              Have an idea, opportunity, or just want to connect?
              I'd love to hear from you.
            </p>

            <div className="contact-info-list">

              <a
                href="mailto:sandhyajs2025@gmail.com"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <Mail size={18} />
                </div>

                <div>
                  <span className="contact-info-label">EMAIL ME</span>
                  <span className="contact-info-value">
                    sandhyajs2025@gmail.com
                  </span>
                </div>

                <ArrowUpRight className="contact-info-arrow" />
              </a>

              <a
                href="tel:+918590182005"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <Phone size={18} />
                </div>

                <div>
                  <span className="contact-info-label">CALL ME</span>
                  <span className="contact-info-value">
                    +91 8590182005
                  </span>
                </div>

                <ArrowUpRight className="contact-info-arrow" />
              </a>

              <a
                href="https://wa.me/918590182005"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <MessageCircle size={18} />
                </div>

                <div>
                  <span className="contact-info-label">WHATSAPP</span>
                  <span className="contact-info-value">
                    Let's chat
                  </span>
                </div>

                <ArrowUpRight className="contact-info-arrow" />
              </a>

            </div>

            <div className="contact-big-text">
              SAY <span>HELLO.</span>
            </div>

          </div>

          {/* RIGHT */}
          <div className="contact-right">

            <div className="contact-form-top">
              <div>
                <span className="contact-form-eyebrow">
                  YOUR MESSAGE
                </span>

                <h3>
                  Send a little
                  <span> note.</span>
                </h3>
              </div>

              <div className="contact-form-symbol">
                <Send size={24} />
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-input-group">
                <label htmlFor="contact-name">01 / YOUR NAME</label>

                <input
                  id="contact-name"
                  type="text"
                  placeholder="What should I call you?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-email">02 / EMAIL ADDRESS</label>

                <input
                  id="contact-email"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">03 / MESSAGE</label>

                <textarea
                  id="contact-message"
                  placeholder="Tell me what's on your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-send-btn"
              >
                <span>LET'S CONNECT</span>

                <div className="contact-send-icon">
                  <ArrowUpRight size={20} />
                </div>
              </button>

            </form>

            <div className="contact-form-footer">
              <span>REPLYING WITH GOOD ENERGY.</span>
              <span>✳</span>
            </div>

          </div>

        </div>

        <footer className="contact-footer">
          <span>© 2026 SANDHYA J S</span>
          <span>CALICUT, INDIA</span>
          <span>MADE WITH INTENTION.</span>
        </footer>

      </div>
    </section>
  )
}