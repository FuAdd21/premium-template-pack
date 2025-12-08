import React from "react";

const ContactMap = () => {
  return (
    <div className="w-full h-[400px] rounded-3xl overflow-hidden border border-white/10 relative z-0 opacity-80 grayscale hover:grayscale-0 transition-all duration-700">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.063683648483!2d-122.41941548468165!3d37.77492927975975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter+HQ!5e0!3m2!1sen!2sus!4v1525424558273"
        width="100%"
        height="100%"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="filter invert contrast-125 brightness-75 hue-rotate-180"
        title="Map"
      />
      
      {/* Overlay to blend with dark theme */}
      <div className="absolute inset-0 bg-slate-900/40 pointer-events-none mix-blend-multiply" />
    </div>
  );
};

export default ContactMap;
