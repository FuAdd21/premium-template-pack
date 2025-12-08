import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-lg font-medium text-white pr-8">{item.q}</span>
        <motion.div
           animate={{ rotate: isOpen ? 180 : 0 }}
           className="shrink-0 text-slate-500"
        >
           <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SaaSFAQ = ({ items }) => {
  return (
    <div className="py-24 bg-black">
      <div className="container mx-auto px-4 max-w-3xl">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Frequently Asked Questions</h2>
         </div>
         <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            {items.map((item, index) => (
               <FAQItem key={index} item={item} />
            ))}
         </div>
      </div>
    </div>
  );
};

export default SaaSFAQ;
