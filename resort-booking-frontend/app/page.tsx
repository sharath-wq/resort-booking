import Footer from "@/components/Footer"
import Gallery from "@/components/Gallery"
import Services from "@/components/Services"
import { HeroSlider } from "@/components/Slider"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSlider />

      {/* Services Section */}
      <Services />

      {/* Gallery Section */}
      <Gallery />

      {/* Footer */}
      <Footer />
    </main>
  )
}
