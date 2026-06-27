import React, { useEffect } from "react";
import "./EnquiryModal.css";
import { useModal } from "../context/ModalContext";

import {
  FaPhoneAlt,
  FaSms,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTimes,
} from "react-icons/fa";

function EnquiryModal() {
  const {
    isEnquiryOpen,
    closeEnquiryModal,
  } = useModal();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeEnquiryModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeEnquiryModal]);

  if (!isEnquiryOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={closeEnquiryModal}
    >
      <div
        className="enquiry-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={closeEnquiryModal}
        >
          <FaTimes />
        </button>

        {/* LEFT */}

        <div className="modal-left">
          <h2>Get in Touch</h2>

          <div className="contact-card">
            <div className="contact-icon">
              <FaPhoneAlt />
            </div>

            <div>
              <span>CALL US</span>
              <h5>+91 70900 70095</h5>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaSms />
            </div>

            <div>
              <span>SMS MESSAGE</span>
              <h5>+91 70900 70095</h5>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaWhatsapp />
            </div>

            <div>
              <span>WHATSAPP</span>
              <h5>Chat Instantly</h5>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <span>EMAIL</span>
              <h5>info@ashrayaestates.com</h5>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <span>OFFICE</span>
              <h5>Bengaluru, Karnataka</h5>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="modal-right">
          <h2>Send us a message</h2>

          <p>
            We'll respond within 24 hours.
          </p>

          <form className="enquiry-form">

            <div className="form-grid">

              <input
                type="text"
                placeholder="Your Name *"
              />

              <input
                type="tel"
                placeholder="Phone Number *"
              />

              <input
                type="text"
                placeholder="City *"
              />

              <select>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Farm Land</option>
              </select>

            </div>

            <textarea
              rows="5"
              placeholder="Message (optional)"
            ></textarea>

            <div className="modal-buttons">

              <button
                type="submit"
                className="callback-btn"
              >
                Get a Callback
              </button>

              <a
                href="https://wa.me/917090070095"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-btn"
              >
                Chat on WhatsApp
              </a>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default EnquiryModal;