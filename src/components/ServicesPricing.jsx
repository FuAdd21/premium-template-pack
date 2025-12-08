import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const ServicesPricing = ({ plans }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
      {plans.map((plan, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 }}
          className={`relative p-8 rounded-3xl border transition-all duration-300 ${
            plan.popular
              ? "bg-white/10 border-cyan-500/50 shadow-[0_0_30px_rgba(34,211,238,0.15)] scale-105 z-10"
              : "bg-white/5 border-white/10 hover:border-white/20"
          }`}
        >
          {plan.popular && (
            <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-cyan-500 text-black text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
              Most Popular
            </div>
          )}

          <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-sm text-slate-400">$</span>
            <span className="text-4xl font-extrabold text-white">{plan.price}</span>
            <span className="text-sm text-slate-400">/project</span>
          </div>
          <p className="text-slate-400 text-sm mb-8">{plan.description}</p>

          <ul className="space-y-4 mb-8">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                <div className={`p-1 rounded-full ${plan.popular ? "bg-cyan-500/20 text-cyan-400" : "bg-white/10 text-slate-400"}`}>
                  <Check size={12} />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <button
            className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              plan.popular
                ? "bg-cyan-500 text-black hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Choose Plan
            <ArrowRight size={16} />
          </button>
        </motion.div>
      ))}
    </div>
  );
};

export default ServicesPricing;
