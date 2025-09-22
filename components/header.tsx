import { Button } from "@/components/ui/button"
import { Droplets } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Droplets className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">AquaPure</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Home
          </a>
          <a
            href="#certifications"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Certifications
          </a>
          <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <Button size="sm">Buy Now</Button>
        </div>
      </div>
    </header>
  )
}
