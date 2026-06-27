import React, { useState } from "react";
import "./Highlights.css";

import img1 from "../../assets/gallery1.jpg";
import img2 from "../../assets/gallery2.jpg";
import img3 from "../../assets/gallery3.jpg";
import img4 from "../../assets/gallery4.jpg";
import img5 from "../../assets/gallery5.jpg";
import img6 from "../../assets/gallery6.jpg";

function Highlights() {
  const images = [img1, img2, img3, img4, img5, img6];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <section className="gallery-section">
        <div className="container">

          <div className="gallery-heading text-center">
            <span className="gallery-subtitle">PROJECT GALLERY</span>
            <h2>Explore Ashraya Arika</h2>
            <p>
              Discover the beauty of our premium plotted development through
              carefully captured project photographs.
            </p>
          </div>

          <div className="gallery-grid">

            {images.map((image, index) => (
              <div
                key={index}
                className={`gallery-item ${
                  index === 0
                    ? "gallery-large"
                    : index === 5
                    ? "gallery-wide"
                    : ""
                }`}
              >
                <img src={image} alt={`Gallery ${index + 1}`} />

                <div className="gallery-overlay">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(image)}
                  >
                    🔍 View Photo
                  </button>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <span
            className="close-btn"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </span>

          <img
            src={selectedImage}
            alt="Preview"
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default Highlights;