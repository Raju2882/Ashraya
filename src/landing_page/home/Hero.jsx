import React from "react";
import "./HeroSection.css";
import { useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import { useModal } from "../../context/ModalContext";

function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const { openEnquiryModal } = useModal();
  const { openSiteVisitModal } = useModal();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  console.log("Scrolled:", scrolled);
  return (
    <section className="hero-section">
      {/* Navbar */}
      <nav className={`navbar navbar-expand-lg custom-navbar ${scrolled ? "scrolled" : ""
        }`}
      >
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src={logo} alt="Arika Logo" className="logo" />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-4">
              <li className="nav-item">
                <a className="nav-link active" href="/">
                  Overview
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Pricing
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Location
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Master Plane
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="d-flex align-items-center gap-5 ">
            <button className="btn btn-warning px-4" onClick={openEnquiryModal}>
              Enquire Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="container hero-content mt-10">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 text-white">
            <p className="hero-subtitle ps-3">ASHRAYA ESISTATES-BUILDING TRUST-CREATING VALUE</p>

            <h1 className="hero-title">
              Welcome To <br />
              Ashraya Arika
            </h1>

            <p className="hero-description">
              Premium Plotes Near Doddaballapure<br />
              start at #3,499/-<br />
              Invest Today in North Benglure Fastest Growing Corridore
            </p>

            <div className="d-flex gap-3 mt-4">
              <button
                className="btn btn-warning btn-lg"
                onClick={() => {
                  console.log("Button Clicked");
                  openSiteVisitModal();
                }}
              >
                Book Free Site Visit
              </button>

              <button
                className="btn btn-outline-light btn-lg nav-b ms-3"
                onClick={openSiteVisitModal}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>



      <div className="container project-stats-container">
        <div className="project-stats row g-0">

          <div className="col-lg-3 col-md-6 stat-item">
            <div className="stat-icon">
              <i className="fas fa-layer-group"></i>
            </div>

            <div>
              <h2>06</h2>
              <h6>Premium Plots</h6>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 stat-item">
            <div className="stat-icon">
              <i className="fas fa-home"></i>
            </div>

            <div>
              <h2>Sold Out</h2>
              <h6>Available Now</h6>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 stat-item">
            <div className="stat-icon">
              <i className="fas fa-tags"></i>
            </div>

            <div>
              <h2>₹1499</h2>
              <h6>Starting Price / Sq.ft</h6>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 stat-item border-end-0">
            <div className="stat-icon">
              <i className="fas fa-shield-alt"></i>
            </div>

            <div>
              <h2>Approved</h2>
              <h6>RERA Certified</h6>
            </div>
          </div>

        </div>
      </div>


      {/* Floating Buttons */}
      <div className="floating-icons">
        <a href="tel:+916363059614" className="call-btn">
          <i className="fas fa-phone"></i>
          <span>Call Now</span>
        </a>

        <a
          href="https://wa.me/916363059614"
          className="whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>

      </div>
    </section>
  );
}

export default Hero;