"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-16">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-4xl font-bold text-center mb-16 text-violet-600 dark:text-violet-400"
      >
        Let's Work Together
      </motion.h2>

      <div className="max-w-3xl mx-auto">
        <motion.form
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.3, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-8 p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-4 focus:ring-violet-200 dark:focus:ring-violet-900/50 transition text-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-4 focus:ring-violet-200 dark:focus:ring-violet-900/50 transition text-lg"
          />
          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-4 focus:ring-violet-200 dark:focus:ring-violet-900/50 transition text-lg resize-none"
          ></textarea>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            type="submit"
            className="w-full py-5 bg-violet-600 text-white rounded-2xl font-bold text-lg hover:bg-violet-700 transition shadow-lg hover:shadow-xl"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
