import React, { createContext, useContext, useState, useCallback } from 'react';
import { InquiryModal } from '../components/InquiryModal';

interface InquiryContextValue {
  openInquiry: () => void;
  closeInquiry: () => void;
}

const InquiryContext = createContext<InquiryContextValue>({
  openInquiry: () => {},
  closeInquiry: () => {},
});

export const useInquiry = () => useContext(InquiryContext);

export const InquiryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const openInquiry = useCallback(() => setIsOpen(true), []);
  const closeInquiry = useCallback(() => setIsOpen(false), []);

  return (
    <InquiryContext.Provider value={{ openInquiry, closeInquiry }}>
      {children}
      <InquiryModal isOpen={isOpen} onClose={closeInquiry} />
    </InquiryContext.Provider>
  );
};
