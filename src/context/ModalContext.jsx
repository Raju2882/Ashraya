import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

export function ModalProvider({ children }) {

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);

  /* ==========================
      Enquiry Modal
  ========================== */

  const openEnquiryModal = () => {
    setIsEnquiryOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeEnquiryModal = () => {
    setIsEnquiryOpen(false);
    document.body.style.overflow = "auto";
  };

  /* ==========================
      Site Visit Modal
  ========================== */

  const openSiteVisitModal = () => {
    setIsSiteVisitOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeSiteVisitModal = () => {
    setIsSiteVisitOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <ModalContext.Provider
      value={{
        /* Enquiry */

        isEnquiryOpen,
        openEnquiryModal,
        closeEnquiryModal,

        /* Site Visit */

        isSiteVisitOpen,
        openSiteVisitModal,
        closeSiteVisitModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}