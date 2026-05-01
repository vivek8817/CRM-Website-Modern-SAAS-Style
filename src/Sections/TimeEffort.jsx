
import { motion } from "framer-motion";
import SaveTime from "../Components/SaveTime";


const TimeEffort = () => {


  return (
    <section className="w-full bg-background py-72">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-container mx-auto px-16 flex flex-col items-center"
      >
        {/* --- MAIN HEADER --- */}
        {/* text-h2 (36px). tracking-tight, centered text, mb-64 (64px) spacing below */}
        <h2 className="text-h2 font-semibold text-text-dark tracking-tight text-center max-w-[700px] mb-64 leading-tight">
          Save time and effort for you and your employees.
        </h2>

        <SaveTime
          number="1"
          title="Instant insights for smarter business decisions"
          description="Making the right decisions is crucial for driving success."
          points={["Procurement Management", "Logistics & Shipping Tracking"]}
          imageSrc="https://framerusercontent.com/images/UO241NjozgHZjrB6Ictpq4FGRw.png"
        >
          Get Started Now
        </SaveTime>

        <SaveTime
          number="2"
          isReversed={true}
          title="Finances with intelligent management tools"
          description="NexusHR's finance module empowers businesses with intelligent management tools designed to streamline financial operations."
          imageSrc="https://framerusercontent.com/images/TM9a2sKJzqLcI6KNHZEHhLwEYQ.png"
        >
          Get Started Now
        </SaveTime>

        <SaveTime
          number="3"
          title="Unlock actionable insights with powerful analytics"
          description="The Analytics and Reporting module in NexusHR provides businesses with powerful tools."
          points={["Custom Report Builder.", "Data Anomaly Detection."]}
          imageSrc="https://framerusercontent.com/images/34kEKZWoVjmfv8eyXLzOZsqGQc.png"
        >
          Get Started Now
        </SaveTime>
      </motion.div>
    </section>
  );
};

export default TimeEffort;
