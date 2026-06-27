import React from "react";
import "./Feedback.css";

function Feedback() {
  const testimonials = [
    {
      name: "Rohith Kumar",
      role: "Verified Plot Owner",
      review:
        "Trusted team with premium plotted projects. Great experience!",
    },
    {
      name: "Puneeth Gowda",
      role: "Verified Plot Owner",
      review:
        "Good location, clear documentation and professional support.",
    },
    {
      name: "Kiran Shetty",
      role: "Verified Plot Owner",
      review:
        "Well-planned layouts and top-class amenities. Highly recommended!",
    },
  ];

  return (
    <section className="feedback-section">
      <div className="container">

        <div className="feedback-header text-center">
          <p className="feedback-tag">PATRON STORIES</p>

          <h2 className="feedback-title">
            What Our <span>Customers Say</span>
          </h2>

          <div className="feedback-line"></div>

          <p className="feedback-description">
            Read real feedback from investors and families who
            secured their dream plots with Ashraya Estates.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {testimonials.map((item, index) => (
            <div className="col-lg-4" key={index}>
              <div className="testimonial-card">

                <div className="stars">
                  ★★★★★
                </div>

                <p className="review">
                  "{item.review}"
                </p>

                <hr />

                <div className="customer-info">
                  <div className="avatar">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h6>{item.name}</h6>
                    <span>{item.role}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Feedback;