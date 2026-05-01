import { motion } from "framer-motion";

import herobg from "../assets/herobg.png";
import CtaBtn from "../UI-Elements/CtaBtn";
import LineGraphs from "../Graphs/LineGraphs";
import PieGraph from "../Graphs/PieGraph";

const HeroSection = () => {
  const circleClasses =
    "absolute w-12 h-12 bg-background border border-text-grey/40 rounded-full pointer-events-none";

  return (
    <>
      {/* Hero shell controls overlap and clipping behavior */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-screen relative overflow-visible bg-contain"
        style={{ backgroundImage: `url(${herobg})` }}
      >
        {/* 
            px-16 = 16px padding
            pt-96 = 96px top padding (translates old pt-24)
            md:pt-128 = 128px top padding on desktop (translates old pt-32)
          */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-container px-16 pt-96 md:pt-88 pb-0"
        >
          {/* Centered hero content - constrained width for reading */}
          <div className="mx-auto max-w-[800px] text-center">
            {/* 
                Uses your custom typography variables 
                text-h1 (48px) on mobile, text-hero (64px) on desktop
              */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-24 text-h1 md:text-hero font-semibold tracking-tight text-text-dark leading-tight"
            >
              Boost Business Efficiency with our
              <span className="relative inline-block border border-text-grey/40 rounded-lg mx-12 align-middle">
                {/* Corner Circles */}
                <span
                  className={`${circleClasses} top-0 left-0 -translate-x-1/2 -translate-y-1/2`}
                ></span>
                <span
                  className={`${circleClasses} top-0 right-0 translate-x-1/2 -translate-y-1/2`}
                ></span>
                <span
                  className={`${circleClasses} bottom-0 right-0 translate-x-1/2 translate-y-1/2`}
                ></span>
                <span
                  className={`${circleClasses} bottom-0 left-0 -translate-x-1/2 translate-y-1/2`}
                ></span>

                {/* Text Content */}
                {/* px-24 and py-8 give it a nice snug box feel. Inherits the text-text-dark and font sizes automatically! */}
                <span className="block px-10 py-2 leading-tight text-text-grey">
                  ERP Solution
                </span>
              </span>
            </motion.h1>

            <p className="mt-20 text-text-grey text-base md:text-lg max-w-[600px] mx-auto">
              Boost your business efficiency with our ERP solutions designed to
              streamline operations, enhance collaboration
            </p>

            {/* Buttons - gap-12 (12px) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-32 flex justify-center gap-12"
            >
              <CtaBtn bg="bg-cta-primary" textColor="text-text black">
                Get 14 Days Free Trial
              </CtaBtn>
              <CtaBtn
                bg="bg-cta-white"
                textColor="text-text-black"
                rounded="rounded-full"
              >
                Book a Free Demo
              </CtaBtn>
            </motion.div>
          </div>

          {/* 
              Floating dashboard block
              translate-y-48 = 48px shift downwards 
            */}

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto mt-16 max-w-[1250px] h-[720px] rounded-layout border-12 border-text-white/40 shadow-1xl overflow-hidden  bg-background translate-y-40 md:translate-y-64 "
          >
            {/* Dashboard Card utilizing your layout radius */}
            <div className="flex flex-col h-full  border border-text-grey/20 bg-surface shadow-1xl">
              {/* --- BROWSER TOP BAR --- */}
              <div className="flex items-center justify-between border-b border-text-grey/20  px-16 py-12 rounded-layout">
                {/* Left Section: Controls & Navigation */}
                <div className="flex items-center gap-24">
                  {/* Window Dots (using your exact provided sizing/opacity) */}
                  <div className="flex items-center gap-8">
                    <span className="h-10 w-10 rounded-full bg-text-grey"></span>
                    <span className="h-10 w-10 rounded-full bg-text-grey/70"></span>
                    <span className="h-10 w-10 rounded-full bg-text-grey/40"></span>
                  </div>

                  {/* Navigation Icons */}
                  <div className="flex items-center gap-16 text-text-dark">
                    <iconify-icon
                      icon="solar:sidebar-minimalistic-linear"
                      class="text-[20px] cursor-pointer hover:text-text-grey transition-colors"
                    ></iconify-icon>
                    <iconify-icon
                      icon="solar:alt-arrow-left-linear"
                      class="text-[20px] cursor-pointer hover:text-text-grey transition-colors"
                    ></iconify-icon>
                    <iconify-icon
                      icon="solar:alt-arrow-right-linear"
                      class="text-[20px] text-text-grey/50"
                    ></iconify-icon>{" "}
                    {/* Disabled state look */}
                  </div>
                </div>

                {/* Center Section: URL Bar */}
                {/* flex-1 and max-w constrain it to look like a real browser search bar */}
                <div className="hidden md:flex items-center  gap-12 flex-1 max-w-[500px] justify-center">
                  <iconify-icon
                    icon="solar:shield-check-linear"
                    class="text-[20px] text-text-dark"
                  ></iconify-icon>

                  {/* The Input Pill */}
                  <div className="flex w-full items-center justify-between bg-background h-32 px-16 rounded-[8px] border border-text-grey/10">
                    <div className="flex items-center justify-center  w-full gap-8">
                      <iconify-icon
                        icon="solar:lock-keyhole-minimalistic-bold"
                        class="text-[14px] text-text-dark"
                      ></iconify-icon>
                      {/* text-sm maps to 14px in your config */}
                      <span className="text-sm font-medium text-text-dark tracking-tight">
                        NexusHR.com
                      </span>
                    </div>
                    <iconify-icon
                      icon="solar:refresh-linear"
                      class="text-[16px] text-text-dark cursor-pointer hover:rotate-180 transition-transform duration-300"
                    ></iconify-icon>
                  </div>
                </div>

                {/* Right Section: Actions */}
                <div className="flex items-center gap-16 text-text-dark">
                  {/* Export/Share Icon */}
                  <iconify-icon
                    icon="solar:export-linear"
                    class="text-[20px] cursor-pointer hover:text-text-grey transition-colors"
                  ></iconify-icon>
                  {/* Plus/Add Icon */}
                  <iconify-icon
                    icon="solar:math-plus-linear"
                    class="text-[24px] cursor-pointer hover:text-text-grey transition-colors"
                  ></iconify-icon>
                  {/* Tabs/Copy Icon */}
                  <iconify-icon
                    icon="solar:copy-linear"
                    class="text-[20px] cursor-pointer hover:text-text-grey transition-colors"
                  ></iconify-icon>
                </div>
              </div>

              <div className="flex h-full w-full bg-background font-sans text-text-dark overflow-hidden">
                {/* =========================================
                        1. SIDEBAR SECTION
                    ========================================= */}
                <aside className="flex flex-col w-240 h-auto border-r border-text-grey/10 bg-surface/90 backdrop-blur-sm flex flex-col shrink-0 z-10">
                  {/* Sidebar Header / Logo */}
                  <div className="h-40 flex items-center p-24 ">
                    <div className="flex items-center gap-12">
                      <div className="w-32 h-32 bg-cta-primary rounded-xl flex items-center justify-center shadow-sm">
                        <iconify-icon
                          icon="solar:leaf-bold"
                          class="text-text-dark text-base"
                        ></iconify-icon>
                      </div>
                      <span className="font-semibold text-base tracking-tight text-text-dark">
                        NexusHR
                      </span>
                    </div>
                  </div>

                  {/* Sidebar Navigation */}
                  <nav className="px-16 py-24 flex-1 flex flex-col gap-4 overflow-y-auto">
                    <a
                      href="#"
                      className="flex items-center gap-12 px-16 py-12 rounded-card text-sm font-medium bg-text-dark text-surface shadow-md transition-colors"
                    >
                      <iconify-icon
                        icon="solar:pie-chart-2-bold"
                        class="text-[20px]"
                      ></iconify-icon>
                      Analytics
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-12 px-16 py-12 rounded-card text-sm font-medium text-text-grey hover:bg-background hover:text-text-dark transition-colors"
                    >
                      <iconify-icon
                        icon="solar:users-group-two-rounded-linear"
                        class="text-[20px]"
                      ></iconify-icon>
                      Employees
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-12 px-16 py-12 rounded-card text-sm font-medium text-text-grey hover:bg-background hover:text-text-dark transition-colors"
                    >
                      <iconify-icon
                        icon="solar:calendar-linear"
                        class="text-[20px]"
                      ></iconify-icon>
                      Schedule
                    </a>
                  </nav>

                  {/* Sidebar Footer / User Profile */}
                  <div className="p-16 border-t border-text-grey/10">
                    <div className="flex items-center gap-12  rounded-card p-12 cursor-pointer hover:border-text-grey/30 transition-colors">
                      <img
                        src="https://cdn.pixabay.com/photo/2023/06/23/11/23/ai-generated-8083323_1280.jpg"
                        alt="Profile"
                        className="w-40 h-40 rounded-full object-cover shadow-sm ring-2 ring-surface"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-text-dark truncate">
                          Sarah Jenkins
                        </p>
                        <p className="text-[12px] text-text-grey truncate">
                          HR Director
                        </p>
                      </div>
                      <iconify-icon
                        icon="solar:alt-arrow-right-linear"
                        class="text-text-grey text-[20px]"
                      ></iconify-icon>
                    </div>
                  </div>
                </aside>

                {/* =========================================
      2. MAIN CONTENT (ANALYTICS SECTION)
  ========================================= */}
                <main className="flex-1 h-full overflow-y-auto p-18 md:py-24 px-10 bg-surface ">
                  <div className="max-w-container mx-auto flex flex-col gap-24 pb-12 h-full">
                    {/* Page Header & Filters */}
                    <div className="flex flex-col  md:flex-row md:items-end justify-between gap-16 mt-0">
                      <div>
                        <h1 className="text-h3 font-semibold tracking-tight text-text-dark leading-none">
                          Analytics & Performance
                        </h1>
                        <p className="text-sm text-text-grey mt-8">
                          Deep dive into workforce metrics and trends.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-12">
                        {/* Department Filter */}
                        <div className="relative shrink-0">
                          <div className="absolute inset-y-0 left-0 pl-12 flex items-center pointer-events-none">
                            <iconify-icon
                              icon="solar:buildings-2-linear"
                              class="text-text-grey text-[18px]"
                            ></iconify-icon>
                          </div>
                          <select className="appearance-none bg-surface border border-text-grey/20 text-text-dark text-sm font-medium rounded-card pl-40 pr-32 h-40 focus:outline-none focus:ring-2 focus:ring-cta-primary cursor-pointer hover:border-text-grey/40 transition-all">
                            <option>All Departments</option>
                            <option>Engineering</option>
                            <option>Design</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-12 flex items-center pointer-events-none">
                            <iconify-icon
                              icon="solar:alt-arrow-down-linear"
                              class="text-text-grey"
                            ></iconify-icon>
                          </div>
                        </div>

                        {/* Export Button */}
                        <button className="flex items-center gap-8 bg-text-dark text-surface px-16 h-40 rounded-card text-sm font-medium hover:opacity-90 transition-opacity active:scale-95">
                          <iconify-icon
                            icon="solar:printer-linear"
                            class="text-[18px]"
                          ></iconify-icon>
                          Export
                        </button>
                      </div>
                    </div>

                    {/* Top Grid: Line Chart & Pie Chart Placeholders */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 mt-10 h-full ">
                      {/* Attendance Trend */}
                      <div className="bg-surface rounded-layout p-24 shadow-sm border border-text-grey/10 lg:col-span-2 flex flex-col min-h-[360px] h-full">
                        <div className="flex items-center justify-between mb-24">
                          <div>
                            <h2 className="text-h3 font-semibold tracking-tight text-text-dark">
                              Attendance Trend
                            </h2>
                            <p className="text-sm text-text-grey mt-4">
                              Daily physical vs remote presence
                            </p>
                          </div>
                          <div className="flex items-center gap-16">
                            <div className="flex items-center gap-6">
                              <div className="w-8 h-8 rounded-full bg-text-dark"></div>
                              <span className="text-sm text-text-grey font-medium">
                                Present
                              </span>
                            </div>
                            <div className="flex items-center gap-6">
                              <div className="w-8 h-8 rounded-full bg-cta-primary"></div>
                              <span className="text-sm text-text-grey font-medium">
                                Remote
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Chart UI Placeholder */}
                        <div className=" flex-1 w-full mt-8 bg-background/50 rounded-card border border-dashed border-text-grey/30 flex items-center justify-center text-text-grey text-sm">
                          <LineGraphs />
                        </div>
                      </div>

                      {/* Role Distribution */}
                      <div className="bg-surface rounded-layout p-24 shadow-sm border border-text-grey/10 flex flex-col min-h-[360px]">
                        <div className="mb-8">
                          <h2 className="text-h3 font-semibold tracking-tight text-text-dark">
                            Role Distribution
                          </h2>
                          <p className="text-sm text-text-grey mt-4">
                            Breakdown by job function
                          </p>
                        </div>
                        <div className="flex-1 flex flex-col justify-center relative mt-16">
                          <div className="h-[200px] w-full relative">
                            

                            <PieGraph />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>
    </>
  );
};

export default HeroSection;
