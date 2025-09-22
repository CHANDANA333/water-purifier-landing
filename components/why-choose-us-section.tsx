import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, MapPin, Award, Users } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "24/7 Customer Service",
    description: "Round-the-clock support for installation, maintenance, and emergency repairs",
  },
  {
    icon: MapPin,
    title: "Indian-Manufactured",
    description: "Proudly made in India with local expertise and understanding of water conditions",
  },
  {
    icon: Award,
    title: "ISO Certified Quality",
    description: "International quality standards with rigorous testing and quality assurance",
  },
  {
    icon: Users,
    title: "Trusted by 50,000+ Families",
    description: "Join thousands of satisfied customers across India who trust our water purification systems",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose AquaPure?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our commitment to quality, service, and innovation makes us India's trusted water purification partner
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow border-l-4 border-l-primary">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <reason.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
