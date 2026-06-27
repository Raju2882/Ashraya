import React from "react";
import "./About.css";
import {
  FaMapMarkedAlt,
  FaShieldAlt,
  FaBuilding,
  FaRulerCombined,
  FaHome,
  FaLayerGroup,
} from "react-icons/fa";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        {/* Heading */}

        <div className="about-heading">

          <div className="heading-top">
            <span></span>
            <p>ABOUT THE PROJECT</p>
          </div>

          <h2>
            Premium Residential Plots in
            <br />
            Doddaballapur, Bangalore
          </h2>

          <p className="about-description">
            Ashraya Arika offers premium residential plots in one of
            North Bangalore's fastest-growing investment corridors.
            Experience thoughtfully planned layouts with excellent
            connectivity, legal approvals, modern infrastructure,
            and a secure investment for your family's future.
          </p>

        </div>

        {/* Cards */}

        <div className="row g-4 mt-2">

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaLayerGroup />
              </div>

              <div>

                <h3>06</h3>

                <span>Total Plots</span>

              </div>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaHome />
              </div>

              <div>

                <h3>Sold Out</h3>

                <span>Available Now</span>

              </div>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaRulerCombined />
              </div>

              <div>

                <h3>30 × 40</h3>

                <span>Plot Sizes</span>

              </div>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaBuilding />
              </div>

              <div>

                <h3>Residential</h3>

                <span>Project Type</span>

              </div>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaShieldAlt />
              </div>

              <div>

                <h3>RERA</h3>

                <span>Approved</span>

              </div>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="about-card">

              <div className="icon-box">
                <FaMapMarkedAlt />
              </div>

              <div>

                <h3>Doddaballapur</h3>

                <span>North Bangalore</span>

              </div>

            </div>

          </div>

        </div>

        <a href="/" className="about-link">
          KNOW MORE ABOUT ASHRAYA ARIKA →
        </a>

      </div>
    </section>
  );
}

export default About;