import React from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: Props) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center w-full h-full">
      <div className="relative p-4 rounded-lg max-w-xl w-full">
        <button
          onClick={onClose}
          className="absolute right-8 text-blue-600 hover:underline text-2xl"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
