import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MenuSection } from "@/components/menu-section"
import { ExperienceSection } from "@/components/experience-section"
import { ChefSection } from "@/components/chef-section"
import { GallerySection } from "@/components/gallery-section"
import { ReservationSection } from "@/components/reservation-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MenuSection />
      <ExperienceSection />
      <ChefSection />
      <GallerySection />
      <ReservationSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
