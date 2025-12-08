import React from "react";
import { motion } from "framer-motion";

const TechStackMarquee = ({ techStack }) => {
  return (
    <section className="py-12 bg-zinc-50 dark:bg-zinc-900/50 border-y border-zinc-100 dark:border-zinc-800 overflow-hidden">
      <div className="flex relative">
        <motion.div
          className="flex gap-12 sm:gap-24 items-center whitespace-nowrap px-12"
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
        >
          {/* Double the list to create seamless loop */}
          {[...techStack, ...techStack].map((tech, index) => (
            <div
              key={index}
              className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-8 h-8 sm:w-10 sm:h-10"
              />
              <span className="text-lg font-semibold text-zinc-700 dark:text-zinc-300">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackMarquee;
