import React from "react";
import CtaBtn from "../UI-Elements/CtaBtn";

const Navbar = () => {
  return (
    // Outer wrapper: px-16 (16px), pt-24 (24px), md:pt-32 (32px)
    <header className="sticky top-0 z-50 w-full flex justify-center px-16 pt-24 md:pt-32">
      {/* 
        The Floating Pill Container 
        px-24 (24px), py-12 (12px)
        Uses your mapped bg-surface, max-w-container, and rounded-layout variables 
      */}
      <nav className=" bg-surface w-full max-w-container flex items-center justify-between pl-24 pr-14 py-12 rounded-full shadow-sm">
        {/* --- LOGO AREA --- gap-12 (12px) */}
        <div className="flex items-center gap-12 cursor-pointer">
          {/* Mock Logo Icon: w-40 (40px), h-40 (40px) */}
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

          {/* Logo Text */}
          <span className="font-semibold text-h3 tracking-tight text-text-dark">
            NexusHR
          </span>

          
        </div>

        {/* --- LINKS AREA --- gap-32 (32px) */}
        <div className="hidden md:flex items-center gap-32">
          {["Features", "Pricing", "About", "Blog", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-text-dark hover:text-text-grey font-base text-base transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* --- CTA AREA --- */}
        <div className="hidden sm:block">
          {/* Button: px-24 (24px), py-12 (12px)
          <button className="bg-cta-black text-text-white px-24 py-12 rounded-full  text-base hover:opacity-90 transition-opacity">
            Get 14 Days Free Trial
          </button> */}
          <CtaBtn
         
          >Get 14 Days Free Trial</CtaBtn>
        </div>

        {/* Hamburger Menu Icon for Mobile: p-8 (8px), w-24 (24px), h-24 (24px) */}
        <button className="md:hidden text-text-dark p-8 hover:text-text-grey transition-colors">
          <svg
            className="w-24 h-24"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
