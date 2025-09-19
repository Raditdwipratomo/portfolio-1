"use client";

import { motion } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";

export default function Header() {
  return (
    <header className="py-8 px-8 md:px-16 flex justify-between items-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <motion.h1
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-purple-500"
      >
        My Portofolio
      </motion.h1>

      <nav className="hidden md:flex space-x-10">
        {["Home", "Projects", "Skills", "Contact"].map((item, idx) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5 + idx * 0.1,
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-lg font-medium hover:text-violet-600 dark:hover:text-violet-400 transition"
          >
            {item}
          </motion.a>
        ))}
      </nav>

      <DarkModeToggle />
    </header>
  );
}
