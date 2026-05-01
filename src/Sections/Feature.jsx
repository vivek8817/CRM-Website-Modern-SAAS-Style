import {motion} from "framer-motion";

// Data array to keep the component clean and easy to edit
const featuresData = [
  {
    title: "Inventory Management",
    description:
      "It provides businesses with real time form visibility into stock levels.",
    icon: "solar:box-minimalistic-linear",
  },
  {
    title: "Business Intelligence Analytics",
    description:
      "Business Intelligence (BI) and Analytics in NexusHR empower businesses.",
    icon: "solar:chart-square-linear",
  },
  {
    title: "Supply Chain Management",
    description:
      "With real-time inventory tracking form the businesses can monitor stock.",
    icon: "solar:routing-2-linear",
  },
  {
    title: "Finance and Accounting",
    description:
      "The Finance and Accounting module in for NexusHR is designed to streamline.",
    icon: "solar:pie-chart-2-linear",
  },
  {
    title: "Sales & Order Management",
    description:
      "The Sales & Order Management module in NexusHR streamlines the entire sales.",
    icon: "solar:clipboard-list-linear",
  },
  {
    title: "AI-Driven Automation",
    description:
      "Leveraging machine learning algorithms, it automates processes such as invoice.",
    icon: "solar:cpu-linear", // Replaced the custom icon with a relevant Solar icon
  },
];

const Feature = () => {
  return (
    // py-96 (96px) mobile, md:py-128 (128px) desktop padding
    <motion.section 
    initial={{ opacity: 0, y: 80,  }}
            whileInView={{ opacity: 1, y: 0, }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
    className="w-full bg-background py-96 md:py-72">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-container mx-auto px-16"
      >
        {/* --- HEADER --- */}
        {/* mb-64 (64px) spacing below the header */}
        <div className="text-center max-w-[800px] mx-auto mb-64">
          <h2 className="text-h2 md:text-h1 font-semibold text-text-dark tracking-tight">
            Everything in one place.
          </h2>
          <p className="mt-16 text-base md:text-[18px] text-text-grey">
            An ERP SaaS brings everything in one place with all essential
            features.
          </p>
        </div>

        {/* --- FEATURES GRID --- */}
        {/* gap-24 (24px) mobile, md:gap-32 (32px) desktop */}
        <motion.div 
        initial={{ opacity: 0, y: 80,  }}
            whileInView={{ opacity: 1, y: 0, }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24 md:gap-32">
          {featuresData.map((feature, index) => (
            // p-40 (40px) padding inside the cards
            <div
              key={index}
              className="bg-surface rounded-layout p-40 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Icon Wrapper */}
              {/* w-64 h-64 (64px). Uses a gradient from your dark text color to a dark green matching the image */}
              <div className="w-64 h-64 rounded-full bg-gradient-to-b from-text-dark to-[#4A5D1A] flex items-center justify-center mb-24 shadow-inner">
                <iconify-icon
                  icon={feature.icon}
                  class="text-surface text-[32px]"
                ></iconify-icon>
              </div>

              {/* Text Content */}
              <h3 className="text-h3 font-semibold text-text-dark mb-12">
                {feature.title}
              </h3>
              <p className="text-base text-text-grey leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Feature;
