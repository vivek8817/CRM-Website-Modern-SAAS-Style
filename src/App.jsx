import Navbar from "./Sections/Navbar"
import HeroSection from "./Sections/HeroSection"
import Section2 from "./Sections/TrustedBy"
import Feature from "./Sections/Feature"
import TimeEffort from "./Sections/TimeEffort"
import Testimonial from "./Sections/Testimonial"
import Subsribe from "./Sections/Subsribe"
import Footer from "./Sections/Footer"


const App = () => {
  return (
    <div className="min-h-screen bg-background font-sans text-text-dark">
      

    <div className="max-w-container mx-auto">
      <Navbar />
      <main>
      <HeroSection />
      <Section2 />
      <Feature />
      <TimeEffort />
      <Testimonial />
      <Subsribe />
      <Footer />
      </main>
      </div>

    </div>


  )
}

export default App