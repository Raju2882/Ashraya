import React from "react";
import "./Approvals.css";

function Approvals() {
  const approvals = [
    {
      icon: "fas fa-certificate",
      title: "RERA Registered",
      subtitle: "100% COMPLIANT",
      desc: "State-regulated protection ensuring transparency and compliance.",
    },
    {
      icon: "fas fa-check-circle",
      title: "BMRDA Approved",
      subtitle: "BENGALURU METROPOLITAN",
      desc: "Approved layout with proper road widths, utilities and civic amenities.",
    },
    {
      icon: "fas fa-map",
      title: "BDA Approved",
      subtitle: "DEVELOPMENT AUTHORITY",
      desc: "Strategic master plan alignment ensuring clear zoning regulations.",
    },
    {
      icon: "fas fa-file-signature",
      title: "BBMP Approved",
      subtitle: "BRUHAT BENGALURU MAHANAGARA",
      desc: "Verified development plans aligned with municipal standards.",
    },
    {
      icon: "fas fa-university",
      title: "Bank Approved",
      subtitle: "IMMEDIATE FUNDING",
      desc: "Loans available from major banks and financial institutions.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Legal Compliant",
      subtitle: "ZERO ENCUMBRANCE",
      desc: "Clear title reports and legally verified documentation.",
    },
  ];

  return (
    <section className="approvals-section">
      <div className="container">

        <div className="text-center mb-5">
          <p className="approval-tag">
            TRUST & ASSURANCE
          </p>

          <h2 className="approval-title">
            Government & <span>Bank Approvals</span>
          </h2>

          <div className="approval-line"></div>

          <p className="approval-desc">
            Every plot and property is meticulously compliant with
            regulatory standards, offering safe legal titles and
            expedited bank funding options.
          </p>
        </div>

        <div className="row g-4">
          {approvals.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="approval-card">

                <div className="approval-icon">
                  <i className={item.icon}></i>
                </div>

                <div className="approval-content">
                  <h5>{item.title}</h5>

                  <span>{item.subtitle}</span>

                  <p>{item.desc}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Approvals;