"use client";
import { motion } from "framer-motion";

export default function Navigation() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[5000] px-6 py-3 bg-black/20 backdrop-blur-xl border border-white/10 rounded-full">
      <ul className="flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a 
              href={link.href} 
              className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}