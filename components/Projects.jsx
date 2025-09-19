"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Landing Page Start-Up",
    desc: "Landing Page dengan React Js, dan TailwindCSS",
    tech: ["React", "TailwindCSS"],
    link: "https://virtual-r-red.vercel.app/",
  },
  {
    title: "Real Estate Landing Page",
    desc: "Landing Page Real Estate menggunakan Next Js",
    tech: ["Next.js", "Tailwind"],
    link: "https://real-estate-landing-page-three-flax.vercel.app/",
  },
  {
    title: "Mini E-commerce",
    desc: "Sebuah mini E-commerce dengan menggunakan Stripe, dan Next Js",
    tech: ["Next.js", "TailwindCSS", "Stripe"],
    link: "https://simple-ecommerce-with-stripe.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-16">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-4xl font-bold text-center mb-20 text-violet-600 dark:text-violet-400"
      >
        Featured Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            initial={{ opacity: 0, y: 60, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 1.1,
              ease: [0.23, 1, 0.32, 1],
              delay: index * 0.3,
            }}
            whileHover={{
              y: -16,
              scale: 1.03,
              rotateX: 0,
              boxShadow:
                "0 30px 60px -15px rgba(139, 92, 246, 0.25), 0 15px 30px -10px rgba(139, 92, 246, 0.15)",
              transition: {
                type: "spring",
                stiffness: 250,
                damping: 20,
                mass: 1,
              },
            }}
            whileTap={{ scale: 0.98 }}
            className="block bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all cursor-pointer overflow-hidden group"
          >
            <div className="relative">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-500">
                {project.title}
              </h3>
              <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-500">
              {project.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="text-xs bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-300 px-3 py-1.5 rounded-full font-medium group-hover:bg-violet-200 dark:group-hover:bg-violet-800 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <div className="flex items-center text-violet-600 dark:text-violet-400 font-medium group-hover:gap-2 transition-all duration-500">
              View Project
              <motion.div
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-block glow-on-hover"
              >
                →
              </motion.div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
