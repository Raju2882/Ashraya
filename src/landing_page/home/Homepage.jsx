import React, { useEffect } from "react";
import { useModal } from "../../context/ModalContext";

import About from "./About";
import Hero from "./Hero";
import Highlights from "./Highlights";
import Why from "./Why";
import Approvals from "./Approvals";
import Feedback from "./Feedback";
import FAQ from "./FAQ";
import ContactForm from "./ContactForm";
import Footer from "../Footer";
import Pricing from "./Pricing";
import Nearby from "./Nearby";

import EnquiryModal from "../../enquiry/EnquiryModal";
import SiteVisitModal from "../../enquiry/SiteVisitModal";
import MobileFooter from "../../enquiry/MobileFooter";
function Homepage() {

  const { openEnquiryModal } = useModal();

 useEffect(() => {

  const hasSeenPopup = localStorage.getItem("enquiryPopup");

  if (!hasSeenPopup) {

    const timer = setTimeout(() => {

      openEnquiryModal();

      localStorage.setItem("enquiryPopup", "true");

    }, 2000);

    return () => clearTimeout(timer);
  }

}, [openEnquiryModal]);
  return (
    <>
      <Hero />
      <About />
      <Highlights />
      <Pricing />
      <Nearby />
      <Why />
      <Approvals />
      <Feedback />
      <FAQ />
      <ContactForm />

      <MobileFooter />
      <EnquiryModal />
      <SiteVisitModal />

      <Footer />
    </>
  );
}

export default Homepage;