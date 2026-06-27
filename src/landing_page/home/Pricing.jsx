import React from "react";
import "./Pricing.css";
import {
  FaRulerCombined,
  FaHome,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaCalendarAlt,
} from "react-icons/fa";

import { useModal } from "../../context/ModalContext";

function Pricing() {
  const { openModal } = useModal();

  const plots = [
    {
      size: "1/4 Acre",
      price: "Contact Us",
      popular: false,
    },
    {
      size: "1/2 Acre",
      price: "Contact Us",
      popular: true,
    },
    {
      size: "1 Acre",
      price: "Contact Us",
      popular: false,
    },
  ];

  return (
    <section className="pricing-section">
      <div className="container">

        <div className="pricing-heading">
          <div className="pricing-tag">
            <span></span>
            PRICING & AVAILABILITY
            <span></span>
          </div>

          <h2>
            Plot Sizes & <span>Pricing</span>
          </h2>

          <div className="title-line"></div>

          <p>
            Choose the perfect plot size for your dream investment.
            All plots are premium, legally approved and ready for registration.
          </p>
        </div>

        <div className="row g-4">

          {plots.map((plot, index) => (

            <div className="col-lg-4" key={index}>

              <div className={`pricing-card ${plot.popular ? "popular" : ""}`}>

                {plot.popular && (
                  <div className="popular-ribbon">
                    MOST POPULAR
                  </div>
                )}

                <div className="card-icon">
                  <FaRulerCombined />
                </div>

                <div className="card-header">
                  <h6>PLOT SIZE</h6>
                  <h3>{plot.size}</h3>
                </div>

                <div className="divider"></div>

                <div className="price-box">
                  <h6>PRICE</h6>
                  <h4>{plot.price}</h4>
                </div>

                <div className="divider"></div>

                <ul className="feature-list">
                  <li>
                    <FaHome />
                    Premium Residential Plot
                  </li>

                  <li>
                    <FaMapMarkerAlt />
                    Well Planned Layout
                  </li>

                  <li>
                    <FaShieldAlt />
                    All Basic Amenities
                  </li>
                </ul>

                <div className="status">
                  <FaCheckCircle />
                  Available
                </div>

                <button
                  className="enquire-btn"
                  onClick={openModal}
                >
                  Enquire Now
                  <FaArrowRight />
                </button>

              </div>

            </div>

          ))}

        </div>

        <div className="pricing-footer">

          <div className="footer-item">
            <FaCalendarAlt />
            <div>
              <h4>6 of 6</h4>
              <p>Plots already booked.</p>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-item">
            <FaShieldAlt />
            <div>
              <h4>Pricing Confirmed</h4>
              <p>At Site Visit.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Pricing;