import { motion } from "framer-motion";

const TrustedBy = () => {

  const logos = [
    { icon: "solar:shield-star-bold", text: "Logoipsum" },
    { icon: "solar:link-circle-bold", text: "Logoipsum" },
    { icon: "solar:widget-add-bold", text: "Logoipsum" },
    { icon: "solar:box-minimalistic-bold", text: "Logoipsum" },
    { icon: "solar:asterisk-circle-bold", text: "Logoipsum" },
  ];


  return (
    <section className="w-full bg-background py-64 mt-480">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-container mx-auto px-16"
      >
        {/* Section Text */}
        <p className="text-center text-text-grey text-sm md:text-base mb-40">
          Trusted by 10,000+ founders & business owners.
        </p>

        {/* 1. The "Window" (Static) */}
        <div className="overflow-hidden whitespace-nowrap">

        {/* Logos Container - Flex wrap for mobile responsiveness */}
        <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration:5, // Increase duration for a smoother, slower crawl
              ease: "linear",
              repeat: Infinity,
            }}
            className="inline-flex flex-nowrap shrink-0 gap-32 md:gap-64 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden "
          >
            {/* First Set of Logos */}
            {logos.map((logo, index) => (
              <div key={index} className="flex items-center gap-8 text-text-dark font-bold text-h3 tracking-tight whitespace-nowrap">
                <iconify-icon icon={logo.icon} class="text-[28px]" />
                {logo.text}
              </div>
            ))}

            {/* Second Set (Duplicate) - Creates the seamless loop */}
            {logos.map((logo, index) => (
              <div key={`dup-${index}`} className="flex items-center gap-8 text-text-dark font-bold text-h3 tracking-tight whitespace-nowrap">
                <iconify-icon icon={logo.icon} class="text-[28px]" />
                {logo.text}
              </div>
            ))}
          </motion.div>
          </div>
      </motion.div>
    </section>
  );
};

export default TrustedBy;
