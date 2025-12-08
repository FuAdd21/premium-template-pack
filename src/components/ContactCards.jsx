import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Youtube, Twitter } from "lucide-react";

const iconMap = {
  Github,
  Linkedin,
  Youtube,
  Twitter,
};

const ContactCard = ({ icon: Icon, title, content, link, delay }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.02, rotateX: 5, rotateY: 5 }}
      whileTap={{ scale: 0.98 }}
      className="group relative block p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-colors duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="p-4 rounded-2xl bg-white/5 mb-4 group-hover:bg-cyan-500/20 transition-colors duration-500">
          <Icon size={32} className="text-cyan-400 group-hover:text-cyan-300" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 group-hover:text-cyan-200 transition-colors">
          {content}
        </p>
      </div>
    </motion.a>
  );
};

const ContactCards = ({ contactInfo }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 relative z-10">
      <ContactCard
        icon={Mail}
        title="Email"
        content={contactInfo.email}
        link={`mailto:${contactInfo.email}`}
        delay={0.6}
      />
      <ContactCard
        icon={Phone}
        title="Phone"
        content={contactInfo.phone}
        link={`tel:${contactInfo.phone}`}
        delay={0.7}
      />
      
      {/* Social Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col items-center justify-center gap-6"
      >
        <h3 className="text-xl font-bold text-white">Socials</h3>
        <div className="flex gap-4">
          {contactInfo.social.map((item, index) => {
            const Icon = iconMap[item.icon] || Github;
            return (
              <motion.a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, color: "#38BDF8" }}
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title={item.name}
              >
                <Icon size={24} />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default ContactCards;
