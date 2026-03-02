"use client";

import { useState } from "react";
import CalendlyModal from "@/components/CalendlyModal";

export default function ScheduleCallButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-8 py-3 !bg-accent text-black rounded-xl font-semibold"
      >
        Schedule a Call
      </button>

      <CalendlyModal
        isOpen={open}
        onClose={() => setOpen(false)}
        url="https://calendly.com/saransh24/30min"
      />
    </>
  );
}