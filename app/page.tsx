import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { BenefitsSection } from "@/components/benefits-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { CertificationsSection } from "@/components/certifications-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <BenefitsSection />
        <WhyChooseUsSection />
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  )
}
