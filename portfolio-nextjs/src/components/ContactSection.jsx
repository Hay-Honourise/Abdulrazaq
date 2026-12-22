"use client";
import { useState } from "react";

export default function ContactSection() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <section className="contact" id="contact">
      <h2 className="heading srup">
        Get In <span>Touch</span>
      </h2>
      <p className="contact-sub srbottom">
        Have a project in mind? Let&apos;s talk — I&apos;d love to help bring your ideas to life.
      </p>

      {/* Main Action Buttons */}
      <div className="contact-actions srbottom">
        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={`btn ${isFormOpen ? "btn-outline" : "btn-primary"}`}
          title={isFormOpen ? "Collapse email form" : "Write an email"}
        >
          {isFormOpen ? (
            <>
              Hide Email Form <i className="bx bx-chevron-up" />
            </>
          ) : (
            <>
              Write an Email <i className="bx bx-envelope" />
            </>
          )}
        </button>

        <a
          href="https://wa.me/qr/MZEAKVYZRYABE1"
          target="_blank"
          rel="noreferrer"
          className="btn btn-whatsapp"
          title="Chat directly on WhatsApp"
        >
          Direct WhatsApp <i className="bx bxl-whatsapp" />
        </a>
      </div>

      {/* Collapsible Form Container */}
      <div className={`contact-form-wrapper ${isFormOpen ? "open" : "collapsed"}`}>
        <form
          action="https://formsubmit.co/hayhonourise2016@gmail.com"
          method="POST"
          id="contactForm"
          className="contact-form"
        >
          {/* Formsubmit honeypot */}
          <input type="text" name="_honey" style={{ display: "none" }} />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New Portfolio Contact!" />

          <div className="input-box">
            <input type="text" placeholder="Full Name" name="name" required={isFormOpen} />
            <input type="email" placeholder="Email Address" name="email" required={isFormOpen} />
          </div>
          <div className="input-box">
            <input type="tel" placeholder="Mobile Number" name="phone" />
            <input type="text" placeholder="Subject" name="subject" />
          </div>
          <textarea name="message" rows={6} placeholder="Your Message..." required={isFormOpen} />

          <div className="form-submit-row">
            <button type="submit" className="btn btn-primary" title="Send email message">
              Send Message <i className="bx bx-send" />
            </button>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="btn btn-outline btn-cancel"
              title="Close email form"
            >
              Cancel <i className="bx bx-x" />
            </button>
          </div>
        </form>
      </div>

      {/* Social Media Row */}
      <div className="contact-socials srbottom">
        <p className="contact-socials-title">Or connect with me directly</p>
        <div className="social-media">
          <a
            href="https://wa.me/qr/MZEAKVYZRYABE1"
            target="_blank"
            rel="noreferrer"
            className="whatsapp"
            title="Chat on WhatsApp"
          >
            <i className="bx bxl-whatsapp" />
          </a>
          <a
            href="https://twitter.com/intent/tweet?text=Hello%20Abdulrazaq,%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect."
            target="_blank"
            rel="noreferrer"
            className="twitter"
            title="Follow / Message on X (Twitter)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/abdulrazaq-hameed"
            target="_blank"
            rel="noreferrer"
            className="linkedin"
            title="Connect on LinkedIn"
          >
            <i className="bx bxl-linkedin" />
          </a>
          <a
            href="https://m.me/Abdulrazaqhameed"
            target="_blank"
            rel="noreferrer"
            className="facebook"
            title="Chat on Facebook"
          >
            <i className="bx bxl-facebook" />
          </a>
          <a
            href="https://www.youtube.com/@Hay-Honourise"
            target="_blank"
            rel="noreferrer"
            className="youtube"
            title="Subscribe on YouTube"
          >
            <i className="bx bxl-youtube" />
          </a>
        </div>
      </div>
    </section>
  );
}
