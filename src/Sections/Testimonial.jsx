import { motion } from "framer-motion";
import Testimonialvid from "../assets/video.mp4";

// Data array for the bottom grid to keep the JSX clean
const gridTestimonials = [
  {
    name: "Robert Fox",
    role: "Web Developer",
    quote:
      '"The intuitive interface makes it easy for everyone on our team to use NexusHR effectively."',
    company: "Epicurious",
    logoIcon: "solar:layers-bold", // Placeholder icon for Epicurious
    avatar:
      "https://i.pinimg.com/736x/60/5b/9b/605b9b86a82dd0147ed8aa612381326f.jpg",
  },
  {
    name: "Esther Howard",
    role: "UI/UX Designer",
    quote:
      '"The intuitive interface makes it easy for everyone on our team to use NexusHR effectively."',
    company: "Polymath",
    logoIcon: "solar:record-circle-linear", // Placeholder icon for Polymath
    avatar:
      "https://i.pinimg.com/736x/0a/26/2f/0a262f717ce56fb185dbe0fefad16e60.jpg",
  },
  {
    name: "Jacob Jones",
    role: "CEO & Founder",
    quote:
      '"The transition to NexusHR was to seamless. It user friendly interface made onboarding effortless."',
    company: "Acme Corp",
    logoIcon: "solar:star-fall-minimalistic-bold", // Placeholder icon for Acme Corp
    avatar:
      "https://i.pinimg.com/736x/6b/1b/f5/6b1bf5170bd4f80b359ae8c91199ff9e.jpg",
  },
];

const Testimonial = () => {
  return (
    <section className="w-full bg-background py-96 md:py-128">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-container mx-auto px-16 flex flex-col gap-96 md:gap-128"
      >
        {/* =========================================
            PART 1: FEATURED TESTIMONIAL (SPLIT VIEW)
        ========================================= */}
        <div className="flex flex-col md:flex-row items-center gap-48 md:gap-80">
          {/* Left Side: Image with Play Button */}
          <div className="w-full md:w-2/5 relative">
            <div className="relative w-full aspect-square md:aspect-[5/5] rounded-layout overflow-hidden shadow-sm">
              <video
                src={Testimonialvid}
                className="w-full h-full object-cover"
                loop
                muted
                playsInline
              />

              {/* Play Button Overlay - bottom-24 (24px) right-24 (24px) */}
              <button className="absolute bottom-24 right-24 w-48 h-48 bg-surface rounded-card shadow-md flex items-center justify-center hover:scale-105 transition-transform">
                <iconify-icon
                  icon="solar:play-linear"
                  class="text-text-dark text-[24px]"
                ></iconify-icon>
              </button>
            </div>
          </div>

          {/* Right Side: Quote and Author */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            {/* Main Quote Text - using text-h3 (24px) but you can bump to text-h2 if needed */}
            <h3 className="text-h3 md:text-h2 font-semibold text-text-dark leading-snug tracking-tight">
              “NexusHR streamlined our operations saving us hours every week.
              It's a game changer for productivity! We saw a 30% increase
              efficiency after switching”
            </h3>

            {/* Author Block - mt-40 (40px) */}
            <div className="mt-40 flex items-center gap-16">
              {/* Quote Icon Box - bg-cta-primary */}
              <div className="w-48 h-48 bg-cta-primary rounded-lg flex items-center justify-center shadow-sm">
                <iconify-icon
                  icon="solar:quote-right-bold"
                  class="text-text-dark text-[24px]"
                ></iconify-icon>
              </div>

              {/* Author Details */}
              <div className="flex flex-col">
                <span className="font-semibold text-base text-text-dark">
                  Robert Fox
                </span>
                <span className="text-sm text-text-grey">
                  CEO, & Founder at Gr8r
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            PART 2: TESTIMONIAL GRID (3 CARDS)
        ========================================= */}
        {/* gap-24 (24px) on mobile, md:gap-32 (32px) on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 md:gap-32">
          {gridTestimonials.map((item, index) => (
            // bg-surface for white cards, p-40 (40px) padding
            <div
              key={index}
              className="bg-surface rounded-layout p-40 flex flex-col shadow-sm border border-text-grey/5"
            >
              {/* Card Header (Avatar + Info) */}
              <div className="flex items-center gap-16 mb-32">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-48 h-48 rounded-full object-cover object-top"
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-h4 text-text-dark leading-tight">
                    {item.name}
                  </span>
                  <span className="text-base text-text-grey mt-4">
                    {item.role}
                  </span>
                </div>
              </div>

              {/* Card Body (Quote) - flex-1 pushes the logo to the bottom */}
              <p className="text-h4 text-text-dark font-medium leading-relaxed mb-40 flex-1">
                {item.quote}
              </p>

              {/* Card Footer (Company Logo) */}
              <div className="flex items-center gap-12 text-text-dark">
                <iconify-icon
                  icon={item.logoIcon}
                  class="text-[28px]"
                ></iconify-icon>
                <span className="font-bold text-h3 tracking-tight">
                  {item.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonial;
