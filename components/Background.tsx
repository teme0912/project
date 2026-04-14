"use client";
import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Background() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate 3 layers of stars for a 3D parallax effect
  const generateStars = (count: number, sizeMin: number, sizeMax: number, speedMin: number, speedMax: number) => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random percentage spread across width
      top: Math.random() * 100, // Spread across height
      size: Math.random() * (sizeMax - sizeMin) + sizeMin,
      duration: Math.random() * (speedMax - speedMin) + speedMin,
      delay: Math.random() * -20, // Negative delay
      opacity: Math.random() * 0.5 + 0.3,
    }));
  };

  const slowStars = useMemo(() => generateStars(80, 0.5, 1, 30, 50), []); // Far layer (small, slow)
  const midStars = useMemo(() => generateStars(50, 1.2, 2, 15, 25), []); // Mid layer
  const fastStars = useMemo(() => generateStars(20, 2.5, 4, 8, 12), []); // Near layer (large, fast)

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#050508]">
      
      {/* 3D Parallax Star Layers */}
      {mounted && (
        <>
          {/* Layer 1: Far Stars (Slowest) */}
          <div className="absolute inset-0 z-0">
            {slowStars.map((star) => (
              <motion.div
                key={`slow-${star.id}`}
                className="absolute rounded-full bg-slate-300"
                style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, opacity: star.opacity }}
                animate={{ y: [-50, -150, -50], opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3] }}
                transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: "linear" }}
              />
            ))}
          </div>

          {/* Layer 2: Mid Stars (Medium speed) */}
          <div className="absolute inset-0 z-10">
            {midStars.map((star) => (
              <motion.div
                key={`mid-${star.id}`}
                className="absolute rounded-full bg-blue-100"
                style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, opacity: star.opacity }}
                animate={{ y: [-50, -300, -50], opacity: [star.opacity * 0.4, star.opacity, star.opacity * 0.4] }}
                transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: "linear" }}
              />
            ))}
          </div>

          {/* Layer 3: Near Stars (Fastest + Glowing) */}
          <div className="absolute inset-0 z-20">
            {fastStars.map((star) => (
              <motion.div
                key={`fast-${star.id}`}
                className="absolute rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.4)]"
                style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, opacity: star.opacity }}
                animate={{ y: [-50, -600, -50], opacity: [star.opacity * 0.5, star.opacity * 1.5, star.opacity * 0.5] }}
                transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: "linear" }}
              />
            ))}
          </div>
        </>
      )}

      {/* The Moon Engine (Highly detailed) */}
      <motion.div
        className="absolute top-[8%] right-[10%] md:top-[12%] md:right-[15%] w-40 h-40 md:w-56 md:h-56 rounded-full z-10"
        style={{
          background: "radial-gradient(circle at 35% 25%, #f8f9fa 0%, #d4d4d8 20%, #71717a 65%, #18181b 100%)",
          boxShadow: `
            0 0 80px 15px rgba(200, 210, 255, 0.15), 
            inset -15px -15px 30px rgba(0,0,0,0.8),
            inset 5px 5px 20px rgba(255,255,255,0.4)
          `,
        }}
        animate={{
          y: [0, -20, 0], // Subtle hover
          rotate: [0, 5, 0],
          boxShadow: [
            "0 0 80px 15px rgba(200, 210, 255, 0.15), inset -15px -15px 30px rgba(0,0,0,0.8), inset 5px 5px 20px rgba(255,255,255,0.4)",
            "0 0 100px 20px rgba(200, 210, 255, 0.25), inset -15px -15px 30px rgba(0,0,0,0.8), inset 5px 5px 20px rgba(255,255,255,0.4)",
            "0 0 80px 15px rgba(200, 210, 255, 0.15), inset -15px -15px 30px rgba(0,0,0,0.8), inset 5px 5px 20px rgba(255,255,255,0.4)"
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Realistic Craters */}
        <div className="absolute top-[20%] left-[30%] w-6 h-6 rounded-full bg-black/20 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),_1px_1px_2px_rgba(255,255,255,0.2)]"></div>
        <div className="absolute top-[45%] left-[65%] w-10 h-10 rounded-full bg-black/15 shadow-[inset_3px_3px_6px_rgba(0,0,0,0.6),_1px_1px_2px_rgba(255,255,255,0.2)] scale-y-90 rotate-12"></div>
        <div className="absolute top-[60%] left-[25%] w-12 h-10 rounded-full bg-black/10 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.4),_1px_1px_2px_rgba(255,255,255,0.1)] -rotate-6"></div>
        <div className="absolute top-[75%] left-[70%] w-5 h-5 rounded-full bg-black/20 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.5)]"></div>
        <div className="absolute top-[35%] left-[15%] w-3 h-3 rounded-full bg-black/25 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5)]"></div>
      </motion.div>

      {/* Top Left Glow Overlay */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05] 
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full"
      />
      {/* Bottom Right Glow Overlay */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05] 
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"
      />
      
      {/* Grain Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}