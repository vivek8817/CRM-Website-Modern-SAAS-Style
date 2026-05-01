import { motion } from 'framer-motion';
import React from 'react'

const Subsribe = () => {
  return (
    <section className="w-full min-h-screen bg-background flex items-center justify-center py-96 md:py-128 px-16">
  {/* 
    Card Container 
    You can replace the inline style with a background image URL.
    Uses your rounded-layout and max-w-container variables.
  */}
  <motion.div
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }} 
    className="w-full max-w-container relative overflow-hidden rounded-layout flex flex-col items-center justify-center text-center shadow-lg py-128 px-24 md:py-160 md:px-64"
    style={{ 
      backgroundImage: "url(https://framerusercontent.com/images/go9ttdXiMQkqbCUyol9ILZy7iNM.png?scale-down-to=2048)", 
      backgroundSize: "cover", 
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat"
    }}
  >
    {/* 
      Heading 
      Text is set to text-surface (white) to contrast against the dark background image 
    */}
    <h2 className="text-h2 md:text-h1 font-semibold text-surface tracking-tight mb-24 relative z-10">
      Subscribe to your Newsletter
    </h2>

    {/* Subtitle */}
    <p className="text-base md:text-[18px] text-surface/90 max-w-[700px] leading-relaxed mb-48 relative z-10">
      Stay informed and ahead of the curve with the latest updates, insights, and tips 
      from NexusHR. By subscribing to our newsletter
    </p>

    {/* 
      Input Group Container
      A white pill shape containing the input and the dark button
    */}
    <form className="relative w-full max-w-[600px] flex items-center bg-surface rounded-full p-8 shadow-sm z-10">
      
      {/* Email Input */}
      <input 
        type="email" 
        placeholder="Your email Address" 
        required
        className="flex-1 bg-transparent border-none outline-none px-24 text-text-dark text-base placeholder:text-text-grey min-w-0"
      />

      {/* Subscribe Button */}
      <button 
        type="submit" 
        className="bg-text-dark text-surface px-32 py-16 rounded-full font-semibold hover:opacity-90 transition-opacity whitespace-nowrap active:scale-95"
      >
        Subscribe
      </button>
      
    </form>

  </motion.div>
</section>
  )
}

export default Subsribe