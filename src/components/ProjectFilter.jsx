import React from "react";
import { motion } from "framer-motion";

const ProjectFilter = ({ categories, activeFilter, setActiveFilter }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveFilter(category)}
          className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
            activeFilter === category
              ? "text-white"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
          }`}
        >
          {activeFilter === category && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-indigo-600 rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
};

export default ProjectFilter;
