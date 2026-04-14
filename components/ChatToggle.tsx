"use client";

import React, { useState } from "react";
import AIChatWidget from "./AIChatWidget"; // Fixed capitalization to match your file
import { motion, AnimatePresence } from "framer-motion";

export default function ChatToggle() {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      {/* This component acts as a controller. 
        You can either use it to conditionally render the widget 
        or simply use it to pass global state.
      */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        <AIChatWidget />
      </div>
    </>
  );
}