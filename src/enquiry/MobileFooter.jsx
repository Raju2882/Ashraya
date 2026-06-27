import React from "react";
import "./MobileFooter.css";
import { FaPhoneAlt, FaWhatsapp, FaRegEdit } from "react-icons/fa";
import { useModal } from "../context/ModalContext";

function MobileFooter() {

  const { openEnquiryModal } = useModal();

  return (
    <div className="mobile-footer">

      <a href="tel:+916363059614" className="mobile-call">
        <FaPhoneAlt />
        <span>Call</span>
      </a>

      <a
        href="https://wa.me/916363059614"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-whatsapp"
      >
        <FaWhatsapp />
        <span>WhatsApp</span>
      </a>

      <button
        className="mobile-enquiry"
        onClick={openEnquiryModal}
      >
        <FaRegEdit />
        <span>Enquire</span>
      </button>

    </div>
  );
}

export default MobileFooter;