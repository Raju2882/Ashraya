import React from "react";
import "./Why.css";

function Why() {
  const features = [
    {
      icon: "fas fa-chart-line",
      badge: "HIGH GROWTH",
      title: "High Appreciation Potential",
      desc: "North Bengaluru is witnessing rapid infrastructure growth, ensuring excellent long-term value appreciation.",
    },
    {
      icon: "fas fa-road",
      badge: "PROPOSED RING ROAD",
      title: "Near Upcoming STRR",
      desc: "Strategically located near the proposed Satellite Town Ring Road for better connectivity and future growth.",
    },
    {
      icon: "fas fa-building",
      badge: "UPCOMING HUBS",
      title: "Close to IT Hubs & Industries",
      desc: "Easy access to Devanahalli, Aerospace Park, IT hubs, and major employment corridors.",
    },
    {
      icon: "fas fa-indian-rupee-sign",
      badge: "BEST VALUE",
      title: "Affordable Entry Price",
      desc: "Premium plots starting from ₹3,499/sq.ft offering strong investment value.",
    },
  ];

  return (
    <section className="why-section">
      <div className="container">

        <div className="text-center mb-5">
          <p className="why-tag">THE ASHRAYA ADVANTAGE</p>

          <h2 className="why-title">
            Why Choose <span>Ashraya Estates?</span>
          </h2>

          <div className="title-line"></div>

          <p className="why-description">
            We don't just sell plots — we protect your investments
            through premium, legally compliant and high-growth
            gated layouts in North Bengaluru.
          </p>
        </div>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-lg-6" key={index}>
              <div className="advantage-card">

                <div className="card-top">
                  <div className="icon-box">
                    <i className={item.icon}></i>
                  </div>

                  <span className="card-badge">
                    {item.badge}
                  </span>
                </div>

                <h4>{item.title}</h4>

                <p>{item.desc}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Why;