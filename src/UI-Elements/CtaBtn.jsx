
const CtaBtn = ({
  children,
  bg = "bg-cta-black",
  textColor = "text-text-white",
  px = "px-24",
  py = "py-18",
  textSize = "text-base",
  rounded = "rounded-full",
  className = "",
  ...props
}) => {
  return (
    <button
      className={`
        ${bg} 
        ${textColor} 
        ${px} 
        ${py} 
        ${rounded} 
        text-base 
        hover:opacity-90 
        transition-opacity
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default CtaBtn