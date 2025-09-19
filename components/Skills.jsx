"use client";

import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiFramer,
} from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 md:px-16">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="text-4xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-purple-500"
      >
        Skills & Technologies
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.9,
                ease: [0.23, 1, 0.32, 1],
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.08,
                // ❌ ROTATE DIHAPUS — TIDAK ADA EFEK MIRING/SERONG
                boxShadow:
                  "0 20px 40px -10px rgba(139, 92, 246, 0.3), 0 10px 20px -10px rgba(139, 92, 246, 0.2)",
                y: -8,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                  mass: 0.8,
                },
              }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl cursor-pointer select-none"
            >
              {/* Hanya scale, tanpa rotate */}
              <motion.div
                whileHover={{ scale: 1.25 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="text-5xl text-violet-600 dark:text-violet-400 mb-4 drop-shadow-sm"
              >
                <Icon />
              </motion.div>

              <motion.span
                whileHover={{ scale: 1.1, fontWeight: "600" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="text-base font-medium text-gray-800 dark:text-gray-200 text-center mt-2"
              >
                {skill.name}
              </motion.span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
