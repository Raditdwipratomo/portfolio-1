"use client";

import { motion } from "framer-motion";
import Lottie from "lottie-react";
import animationData from "../public/Developer.json";
import { useTypingAnimation } from "./useTypingAnimation";

export default function Hero() {
  const { displayText } = useTypingAnimation(
    "Hi, Saya Radit — Fullstack JavaScript Developer",
    80
  );
  return (
    <section
      id="home"
      className="py-24 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between"
    >
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.4,
          ease: [0.23, 1, 0.32, 1], // Smooth overshoot
          delay: 0.2,
        }}
        className="md:w-1/2"
      >
        <h2 className="text-4xl md:text-6xl font-medium mb-6 leading-tight">
          Halo, Saya Radit 👋
          <span className="text-violet-600 dark:text-violet-400 font-bold">
            Fullstack Developer
          </span>
        </h2>
        <p className="text-xl md:text-2xl mb-8 text-gray-700 dark:text-gray-300 max-w-lg text-justify">
          Saya senang mengubah ide menjadi aplikasi web interaktif dan
          berkinerja tinggi. Dengan Next.js, React, dan Node.js, saya siap
          berkolaborasi untuk membangun solusi digital terbaik.
        </p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          href="#contact"
          className="inline-block px-8 py-4 bg-violet-600 text-white rounded-xl font-semibold text-lg hover:bg-violet-700 transition shadow-lg"
        >
          Get In Touch
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.6,
          ease: [0.16, 1, 0.3, 1], // Smooth elastic feel
          delay: 0.6,
        }}
        className="mt-16 md:mt-0 md:w-1/2 flex justify-center"
      >
        <div className="w-64 h-64 md:w-80 md:h-80 relative">
          <Lottie
            animationData={animationData}
            loop={true}
            autoplay={true}
            className="w-full h-full"
            style={{ transform: "translateZ(0)" }} // Fix rendering issue
          />
        </div>
      </motion.div>
    </section>
  );
}
