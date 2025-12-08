import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const SaaSPricing = ({ plans }) => {
  return (
    <div className="py-24 bg-black" id="pricing">
      <div className="container mx-auto px-4">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Transparent Pricing</h2>
            <p className="text-slate-400">Cancel anytime. No hidden fees.</p>
         </div>

         <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
               <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className={`relative p-8 rounded-3xl border flex flex-col ${
                     plan.popular 
                     ? "bg-white/5 border-cyan-500 shadow-[0_0_30px_rgba(34,211,238,0.1)]" 
                     : "bg-black border-white/10"
                  }`}
               >
                  {plan.popular && (
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan-500 text-black text-xs font-bold uppercase tracking-wider">
                        Most Popular
                     </div>
                  )}

                  <div className="mb-8">
                     <h3 className="text-lg font-medium text-slate-300 mb-2">{plan.name}</h3>
                     <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">${plan.price}</span>
                        <span className="text-slate-500">/mo</span>
                     </div>
                     <p className="text-slate-500 text-sm mt-2">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8 flex-1">
                     {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                           <Check size={16} className="text-cyan-500 shrink-0" />
                           {feature}
                        </li>
                     ))}
                  </ul>

                  <button className={`w-full py-3 rounded-xl font-bold transition-all ${
                     plan.popular
                     ? "bg-cyan-500 text-black hover:bg-cyan-400"
                     : "bg-white/10 text-white hover:bg-white/20"
                  }`}>
                     Get Started
                  </button>
               </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default SaaSPricing;
