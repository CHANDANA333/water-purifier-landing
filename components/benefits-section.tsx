import { CheckCircle } from "lucide-react"

const benefits = [
  {
    title: "Provides Clean Drinking Water",
    description: "Removes 99.9% of bacteria, viruses, and harmful microorganisms",
  },
  {
    title: "Removes Heavy Metals & Impurities",
    description: "Eliminates lead, mercury, arsenic, and other toxic substances",
  },
  {
    title: "Improves Taste & Freshness",
    description: "Crystal clear water with enhanced taste and odor removal",
  },
  {
    title: "Protects Your Health",
    description: "Prevents waterborne diseases and promotes better health",
  },
  {
    title: "Cost-Effective Solution",
    description: "Save money on bottled water while ensuring pure water at home",
  },
  {
    title: "Eco-Friendly Choice",
    description: "Reduce plastic waste and environmental impact",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Pure Water Matters for Your Health</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Experience the difference that truly pure water makes in your daily life and long-term health
              </p>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/family-drinking-clean-pure-water--healthy-lifestyl.jpg"
              alt="Family enjoying pure water"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
