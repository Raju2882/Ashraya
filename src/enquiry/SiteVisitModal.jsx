import React, { useEffect, useState } from "react";
import "./SiteVisitModal.css";
import { useModal } from "../context/ModalContext";
import { FaTimes, FaCalendarAlt, FaWhatsapp } from "react-icons/fa";

function SiteVisitModal() {
  const {
    isSiteVisitOpen,
    closeSiteVisitModal,
  } = useModal();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "Morning (9AM - 12PM)",
  });

  /* ===========================
     ESC KEY CLOSE
  =========================== */

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        closeSiteVisitModal();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [closeSiteVisitModal]);

  /* ===========================
     HIDE MODAL
  =========================== */

  if (!isSiteVisitOpen) return null;

  /* ===========================
     INPUT CHANGE
  =========================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ===========================
     SEND WHATSAPP
  =========================== */

  const sendWhatsApp = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.date
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const message = `Hello Ashraya Estates,

I would like to book a FREE Site Visit.

Name : ${formData.name}

Phone : ${formData.phone}

Preferred Date : ${formData.date}

Preferred Time : ${formData.time}

Please confirm my booking.

Thank you.`;

    window.open(
      `https://wa.me/917090070095?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    closeSiteVisitModal();
  };

  return (
    <div
      className="site-overlay"
      onClick={closeSiteVisitModal}
    >
      <div
        className="site-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="site-close"
          onClick={closeSiteVisitModal}
        >
          <FaTimes />
        </button>

        <h2>Book Site Visit</h2>

        <p>
          Schedule a FREE site tour of
          <strong> Ashraya Estates.</strong>
          <br />
          Cab pickup & drop can be arranged.
        </p>

        <form className="site-form">
          <div className="site-group">
            <label>Your Name *</label>

            <input
              type="text"
              name="name"
              placeholder="e.g. Raju Elagukar"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="site-group">
            <label>Phone Number *</label>

            <input
              type="tel"
              name="phone"
              placeholder="e.g. +91 9876543210"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="site-row">
            <div className="site-group">
              <label>Select Date *</label>

              <div className="date-input">
                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.date}
                  onChange={handleChange}
                />

                <FaCalendarAlt />
              </div>
            </div>

            <div className="site-group">
              <label>Time Slot *</label>

              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
              >
                <option>Morning (9AM - 12PM)</option>
                <option>Afternoon (12PM - 3PM)</option>
                <option>Evening (3PM - 6PM)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="site-submit"
            onClick={sendWhatsApp}
          >
            <FaWhatsapp />

            Confirm & Send WhatsApp
          </button>

          <small>
            Site visits are fully customized.
            <br />
            A dedicated layout manager will accompany you.
          </small>
        </form>
      </div>
    </div>
  );
}

export default SiteVisitModal;