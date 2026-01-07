import React from 'react';
import { MdClose } from 'react-icons/md';

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
  return (
    <>
      {open && (
        <div className="fixed inset-0 overflow-y-auto bg-white bg-opacity-80 z-[999]">
          <div className="flex items-center justify-center min-h-screen">
            <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all md:w-3/4  w-full z-[1000]">
              <div className="flex justify-between items-center text-[#00353E] pt-9 px-8 ">
                <h3 className="font-bold text-2xl">{title}</h3>
                <button onClick={onClose}>
                  <MdClose className="h-6 w-6" />
                </button>
              </div>
              <div className="p-10">{children}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;