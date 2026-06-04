import { createContext, useContext, useState } from 'react';

const RsvpContext = createContext({ open: () => {} });

export function RsvpProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <RsvpContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </RsvpContext.Provider>
  );
}

export const useRsvp = () => useContext(RsvpContext);
