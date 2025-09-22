import { Badge } from "@/components/ui/badge"
import { Shield, Award, CheckCircle, Globe } from "lucide-react"

const certifications = [
  {
    icon: Shield,
    name: "ISO 9001:2015",
    description: "Quality Management System",
  },
  {
    icon: Award,
    name: "NSF Certified",
    description: "International Safety Standards",
  },
  {
    icon: CheckCircle,
    name: "CE Marking",
    description: "European Conformity",
  },
  {
    icon: Globe,
    name: "Made in India",
    description: "Proudly Indian Manufacturing",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Certifications & Trust Badges</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our commitment to quality is backed by international certifications and rigorous testing standards
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <cert.icon className="h-10 w-10 text-primary" />
              </div>
              <div>
                <Badge variant="outline" className="mb-2">
                  {cert.name}
                </Badge>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">2-Year Comprehensive Warranty</span>
          </div>
        </div>
      </div>
    </section>
  )
}
