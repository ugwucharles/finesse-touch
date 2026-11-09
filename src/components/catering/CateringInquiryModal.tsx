"use client";

import React, { useEffect, useRef } from "react";
import { CateringInquiryForm } from "./CateringInquiryForm";

export interface CateringInquiryModalProps {
  isOpen: boolean;
  initialDish?: string;
  onClose: () => void;
}

export function CateringInquiryModal({ isOpen, initialDish, onClose }: CateringInquiryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 md:p-6 lg:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catering-modal-title"
    >
      {/* Backdrop with frosted blur */}
      <div
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl lg:max-w-4xl my-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-200 border border-stone-200 z-10 max-h-[92vh] flex flex-col"
      >
        <div className="flex-1 overflow-y-auto">
          <CateringInquiryForm onClose={onClose} isModal initialDish={initialDish} />
        </div>
      </div>
    </div>
  );
}
