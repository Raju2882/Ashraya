import React, { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question:
        "Are ARIKA plots in Doddaballapur officially approved by municipal authorities?",
      answer:
        "Yes. The project is developed with all necessary approvals and complies with applicable planning regulations.",
    },
    {
      question:
        "Can I avail home loans or plot purchase loans from banks for Ashraya projects?",
      answer:
        "Yes. Leading banks and financial institutions provide loan assistance for eligible customers.",
    },
    {
      question:
        "What physical civil infrastructure is included in the BMRDA plots?",
      answer:
        "The project includes wide roads, drainage systems, electricity connections, water supply provisions, and landscaped areas.",
    },
    {
      question:
        "How do I schedule a site visit, and are there any charges involved?",
      answer:
        "You can schedule a site visit by contacting our sales team. Site visits are completely free of charge.",
    },
    {
      question:
        "What is a major differentiator of Ashraya Estates' paperwork transparency?",
      answer:
        "All legal documents are verified and shared transparently to ensure a secure investment experience.",
    },
  ];

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">

        <div className="faq-header text-center">
          <p className="faq-tag">KNOWLEDGE & CLARITY</p>

          <h2 className="faq-title">
            Frequently Asked <span>Questions</span>
          </h2>

          <div className="faq-line"></div>

          <p className="faq-description">
            Quickly resolve common questions regarding plot approvals,
            bank loans, legal documentation, and site visits.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>

                <span className="faq-icon">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;