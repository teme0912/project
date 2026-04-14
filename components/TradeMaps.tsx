"use client";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function TradeMaps() {
  return (
    <div className="p-8 bg-white/5 border border-white/10 rounded-[40px] relative overflow-hidden min-h-[300px] flex items-center justify-center">
      <Globe className="text-indigo-500/20 absolute scale-[3]" />
      <motion.div 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        className="text-center z-10"
      >
        <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">Ethiopian Trade Link</h2>
        <p className="text-zinc-500 text-sm mt-2">Connecting Local Talent to Global Markets</p>
      </motion.div>
    </div>
  );
}