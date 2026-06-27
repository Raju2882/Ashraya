import React from "react";
import "./ContactForm.css";
import { useModal } from "../../context/ModalContext";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaCheckCircle,
  FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

import heroImage from "../../assets/hero.jpeg";

function ContactForm() {
  const { openSiteVisitModal } = useModal();
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        {/* Heading */}

        <div className="contact-header">

          <p className="contact-tag">
            SCHEDULE MEETING & SITE VISIT
          </p>

          <h2 className="contact-title">
            Schedule Your Complimentary
            <span> Site Visit</span>
          </h2>

          <p className="contact-subtitle">
            Explore Ashraya Arika with our property experts and get complete
            guidance on pricing, approvals and investment potential.
          </p>

        </div>

        <div className="contact-wrapper">

          {/* ======================================
                    LEFT IMAGE
          ====================================== */}

          <div className="contact-image">

            <img
              src={heroImage}
              alt="Ashraya Arika"
            />

            <div className="image-overlay">

              <div className="property-badge">
                PREMIUM LAYOUT
              </div>

              <h3>Ashraya Arika</h3>

              <p>
                Premium Residential Plots
                near Doddaballapur
              </p>

              <div className="property-features">

                <div>
                  <FaCheckCircle />
                  BMRDA Approved
                </div>

                <div>
                  <FaCheckCircle />
                  Ready For Registration
                </div>

                <div>
                  <FaCheckCircle />
                  Bank Loan Available
                </div>

              </div>

              <div className="starting-price">

                <span>Starting From</span>

                <h2>₹1499/sq.ft</h2>

              </div>

              <div className="image-buttons">

                <a href="tel:+917090070095">

                  <FaPhoneAlt />

                  Call Now

                </a>

                <a
                  href="https://wa.me/917090070095"
                  target="_blank"
                  rel="noreferrer"
                >

                  <FaWhatsapp />

                  WhatsApp

                </a>

              </div>

            </div>

          </div>

          {/* ======================================
                    RIGHT FORM
          ====================================== */}

          <div className="contact-card">

            <h3>
              Direct Appointment Portal
            </h3>

            <p className="card-description">
              Book your FREE site visit and get complete pricing,
              offers and legal documentation assistance.
            </p>

            <div className="form-grid">

              <div className="input-group">

                <label>Full Name *</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                />

              </div>

              <div className="input-group">

                <label>Phone Number *</label>

                <input
                  type="tel"
                  placeholder="+91 9876543210"
                />

              </div>

              <div className="input-group">

                <label>Email Address *</label>

                <input
                  type="email"
                  placeholder="you@example.com"
                />

              </div>

              <div className="input-group">

                <label>Project Interested In *</label>

                <select>

                  <option>Ashraya Arika</option>

                  <option>Premium Plots</option>

                  <option>Villa Plots</option>

                  <option>Investment</option>

                </select>

              </div>

              <div className="input-group full-width">

                <label>
                  Message / Special Instructions
                </label>

                <textarea
                  rows="5"
                  placeholder="Preferred visit date, budget, plot size or any questions..."
                ></textarea>

              </div>
            </div>

            {/* Action Buttons */}

            <div className="button-group">

              <button className="submit-btn">

                Submit Inquiry

                <FaArrowRight />

              </button>

              <a
                href="https://wa.me/917090070095"
                target="_blank"
                rel="noreferrer"
                className="contact-whatsapp-btn"
              >

                <FaWhatsapp />

                Chat on WhatsApp

              </a>

            </div>

            {/* Book Site Visit */}

            <button
              type="button"
              className="site-visit-btn"
              onClick={openSiteVisitModal}
            >
              <FaMapMarkerAlt />
              Book FREE Site Visit
            </button>

            {/* Trust Points */}

            <div className="trust-points">

              <span>
                <FaCheckCircle />
                Free Site Visit
              </span>

              <span>
                <FaCheckCircle />
                BMRDA Approved
              </span>

              <span>
                <FaCheckCircle />
                Loan Assistance
              </span>

              <span>
                <FaCheckCircle />
                Legal Documentation
              </span>

            </div>

            {/* Contact Info */}

            <div className="bottom-contact">

              <a href="tel:+917090070095">

                <FaPhoneAlt />

                +91 70900 70095

              </a>

              <a
                href="https://wa.me/917090070095"
                target="_blank"
                rel="noreferrer"
              >

                <FaWhatsapp />

                WhatsApp

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactForm;