import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Rocket } from "lucide-react";

const ContactHero = () => {
  return (
    <div className="relative z-10 text-center mb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "backOut" }}
        className="inline-flex gap-8 mb-8"
      >
        {[Mail, MessageSquare, Rocket].map((Icon, index) => (
          <motion.div
            key={index}
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
            className="p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-[0_0_30px_rgba(56,189,248,0.1)] hover:shadow-[0_0_50px_rgba(56,189,248,0.3)] transition-shadow duration-500"
          >
            <Icon size={32} className="text-cyan-400" />
          </motion.div>
        ))}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
      >
        Let's Build the{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Future
        </span>{" "}
        Together
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xl text-slate-400 max-w-2xl mx-auto"
      >
        Whether you have a project in mind or just want to say hello, my inbox is
        always open for new opportunities.
      </motion.p>
    </div>
  );
};

export default ContactHero;
