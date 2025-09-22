import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Filter, Zap, Gauge, Shield } from "lucide-react"

const features = [
  {
    icon: Filter,
    title: "RO + UV Filtration",
    description: "Advanced reverse osmosis combined with UV sterilization for complete water purification",
  },
  {
    icon: Zap,
    title: "Energy Saving Technology",
    description: "Smart power management reduces electricity consumption by up to 40%",
  },
  {
    icon: Gauge,
    title: "TDS Controller",
    description: "Maintains optimal mineral balance while removing harmful contaminants",
  },
  {
    icon: Shield,
    title: "Warranty Included",
    description: "Comprehensive 2-year warranty with free installation and maintenance",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Advanced Water Purification Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our cutting-edge technology ensures every drop of water is pure, safe, and healthy for your family
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
