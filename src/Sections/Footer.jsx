
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full bg-background relative pt-96 overflow-hidden">
      
      {/* Main Content Container - relative z-10 keeps it above the background text */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-container mx-auto px-16 relative z-10"
      >
        
        {/* =========================================
            TOP SECTION: Branding & Link Columns
        ========================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-64">
          
          {/* Left Column: Branding (Spans 5 columns on desktop) */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* Logo Area (Matches your Navbar) */}
            <div className="flex items-center gap-12 cursor-pointer">
              <div className="w-40 h-40 rounded-lg flex items-center justify-center">
            {/* gap-4 (4px) */}
            <div className="flex flex-col gap-4">
              <div className="w-40 h-40  bg-cta-primary rounded-xl flex items-center justify-center shadow-sm">
                <iconify-icon
                  icon="solar:leaf-bold"
                  class="text-[#111] text-h3"
                ></iconify-icon>
              </div>
            </div>
          </div>
              <span className="font-bold text-text-dark text-h3 tracking-tight">
                NexusHR
              </span>
            </div>

            {/* Description */}
            <p className="text-text-grey text-base mt-24 max-w-[320px] leading-relaxed">
              NexusHR ERP is designed to revolutionize how businesses operate.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-12 mt-32">
              <a href="#" className="w-32 h-32 rounded-full bg-text-dark text-surface flex items-center justify-center hover:opacity-80 transition-opacity">
                <iconify-icon icon="mdi:facebook" class="text-[18px]"></iconify-icon>
              </a>
              <a href="#" className="w-32 h-32 rounded-full bg-text-dark text-surface flex items-center justify-center hover:opacity-80 transition-opacity">
                <iconify-icon icon="mdi:linkedin" class="text-[18px]"></iconify-icon>
              </a>
              <a href="#" className="w-32 h-32 rounded-full bg-text-dark text-surface flex items-center justify-center hover:opacity-80 transition-opacity">
                <iconify-icon icon="mdi:instagram" class="text-[18px]"></iconify-icon>
              </a>
              <a href="#" className="w-32 h-32 rounded-full bg-text-dark text-surface flex items-center justify-center hover:opacity-80 transition-opacity">
                <iconify-icon icon="mdi:telegram" class="text-[18px]"></iconify-icon>
              </a>
            </div>
            
          </div>

          {/* Right Columns: Links (Spans 7 columns on desktop) */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-32">
            
            {/* About Column */}
            <div className="flex flex-col">
              <h4 className="text-text-grey text-base mb-24">About</h4>
              <ul className="flex flex-col gap-16">
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">About Us</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Features</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Blog</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Pricing</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="flex flex-col">
              <h4 className="text-text-grey text-base mb-24">Resources</h4>
              <ul className="flex flex-col gap-16">
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Blog details</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Integration</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Integration Single</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="flex flex-col">
              <h4 className="text-text-grey text-base mb-24">Company</h4>
              <ul className="flex flex-col gap-16">
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Privacy policy</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Terms conditions</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">Changelog</a></li>
                <li><a href="#" className="text-text-dark font-medium text-base hover:text-text-grey transition-colors">404</a></li>
              </ul>
            </div>

          </div>
        </div>

        {/* =========================================
            BOTTOM SECTION: Divider & Copyright
        ========================================= */}
        {/* h-[1px] because you want exactly 1 pixel for a crisp line */}
        <div className="w-full h-[1px] bg-text-grey/20 mt-96 mb-32"></div>
        
        <p className="text-center text-text-grey text-sm mb-48">
          © 2025 <span className="font-semibold text-text-dark">NexusHR</span>, Inc. All rights reserved.
        </p>
      </motion.div>

      {/* ===========================================
          BACKGROUND: Giant Faded Text Watermark
      ========================================= */}
      <div className="relative w-full flex justify-center items-end h-[300px] md:h-[400px] -mt-160 pointer-events-none select-none z-0">
        
        {/* Massive Text */}
        <h1 className="text-[12vw] md:text-[18vw] lg:text-[16vw] font-bold text-text-grey/90 leading-none tracking-tighter mb-72 translate-y-[20%]">
          NexusHR
        </h1>
        
        {/* 
          Gradient Mask Overlay 
          Fades from the background color at the top, down to transparent so the text gets revealed at the bottom 
        */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 from-20%  to-transparent"></div>
      </div>

    </footer>
  )
}

export default Footer