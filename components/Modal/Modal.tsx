import React from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: Props) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center w-full h-full bg-gray-300 bg-opacity-50">
      <div className="relative p-4 rounded-lg max-w-xl w-full">
        <button
          onClick={onClose}
          className="absolute top-6 right-10 text-op-teal hover:underline hover:text-op-charcoal text-3xl"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
