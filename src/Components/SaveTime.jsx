import CtaBtn from "../UI-Elements/CtaBtn";


const SaveTime = ({number, title, description, points = [],isReversed = false, imageSrc, children }) => {
  return (
    // {/* --- CONTENT CARD --- */}
    //     {/* bg-surface, rounded-layout, massive p-64 (64px) padding, shadow */}
        <div className="w-full bg-surface rounded-layout p-64 mb-64 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-48 items-center">
          
          {/* =========================================
              1. LEFT TEXT COLUMN hia ye
          ========================================= */}
          <div  className={`flex flex-col items-start ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
            
            {/* Numbered Badge - w-32 h-32 (32px), rounded-full, text-dark theme, mb-32 (32px) */}
            <div className="w-20 h-40 rounded-full bg-text-dark text-surface flex items-center justify-center font-bold text-sm mb-32 shadow-sm">
              {number}
            </div>

            {/* Feature Sub-heading - text-h3 (24px), text-dark, tracking-tight, mb-12 (12px) */}
            <h3 className="text-h2 font-semibold text-text-dark tracking-tight mb-12">
              {title}
            </h3>

            {/* Description Text - text-base (16px), text-grey theme, mb-32 (32px) */}
            <p className="text-base text-text-grey leading-relaxed mb-32 max-w-[480px]">
              {description}
            </p>

            {/* Iconified List - using check-circle icons from Solar, mb-32 (32px), gap-12 between items */}
            <ul className="flex flex-col gap-12 text-base text-text-dark mb-32">
                {points.map((point, index) => (
                    <li key={index} className="flex items-center gap-12">
                <iconify-icon icon="solar:check-circle-bold" class="text-[28px]"></iconify-icon>
                {point}
              </li>
                ))}
            </ul>

            {/* Primary CTA Button - uses cta-primary theme, rounded-full, px-24 (24px), h-48 (48px), font-semibold */}
            <CtaBtn bg="bg-cta-primary" textColor="text-text black">
                Get Started Now
              </CtaBtn>
          </div>

          {/* =========================================
              2. RIGHT IMAGE COLUMN (PLACEHOLDER)
          ========================================= */}
          {/* A styled container with a light grey frame, waiting for your specific image */}
          <div className={`flex items-center justify-center h-full ${isReversed ? 'md:order-1' : 'md:order-2'}`}>
            <div className="w-full aspect-square bg-text-grey/10 rounded-layout flex items-center justify-center p-32  ">
              <img 
                src={imageSrc} // Replace with your image link
                alt="Time tracker dashboard mockup showing progress bar and task time" 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>

        </div>
  )
}

export default SaveTime