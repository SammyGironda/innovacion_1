// Contexto global para modals de confirmación
import { createContext, useContext, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modal, setModal] = useState({ open: false, message: '', onConfirm: null });

  const showModal = (message, onConfirm) => {
    setModal({ open: true, message, onConfirm });
  };

  const closeModal = () => {
    setModal({ open: false, message: '', onConfirm: null });
  };

  const confirm = () => {
    if (modal.onConfirm) modal.onConfirm();
    closeModal();
  };

  return (
    <ModalContext.Provider value={{ modal, showModal, closeModal, confirm }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
