import { Link } from "react-router-dom"
import { ArrowRight, Code, Palette, Globe, TrendingUp, Smartphone, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Code,
    title: "Développement Web",
    desc: "Sites et applications web sur mesure avec les technologies les plus modernes.",
    items: ["React / Next.js", "Backend scalable", "API RESTful & GraphQL", "CMS headless"],
  },
  {
    icon: Palette,
    title: "Design UI/UX",
    desc: "Interfaces intuitives et esthétiques qui engagent vos utilisateurs.",
    items: ["Wireframing & prototypage", "Design system", "Tests utilisateurs", "Accessibilité"],
  },
  {
    icon: Smartphone,
    title: "Applications Mobiles",
    desc: "Applications natives et cross-platform pour iOS et Android.",
    items: ["React Native", "Flutter", "PWA", "App Store deployment"],
  },
  {
    icon: Globe,
    title: "SEO & Marketing",
    desc: "Stratégies digitales pour maximiser votre visibilité en ligne.",
    items: ["SEO technique", "Content marketing", "Analytics & tracking", "Campagnes SEA"],
  },
  {
    icon: Settings,
    title: "Maintenance & Support",
    desc: "Accompagnement continu pour assurer la pérennité de vos solutions.",
    items: ["Monitoring 24/7", "Mises à jour sécurité", "Hébergement cloud", "Support prioritaire"],
  },
  {
    icon: TrendingUp,
    title: "Consulting Digital",
    desc: "Conseil stratégique pour accélérer votre transformation numérique.",
    items: ["Audit technique", "Feuille de route", "Formation équipes", "Accompagnement agile"],
  },
]

export default function Services() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos services</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Des solutions complètes pour votre présence digitale, de la conception au déploiement.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.title} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <service.icon className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">{service.title}</CardTitle>
              <CardDescription className="text-sm">{service.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center bg-muted/30 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Vous ne trouvez pas ce qu'il vous faut ?</h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Chaque projet est unique. Contactez-nous pour une solution sur mesure.
        </p>
        <Link to="/contact">
          <Button size="lg" className="gap-2">
            Discutons de votre projet <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
