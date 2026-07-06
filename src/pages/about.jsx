import { Link } from "react-router-dom"
import { ArrowRight, Quote, Users, Target, Heart, Award, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  { value: "8+", label: "Années d'expérience" },
  { value: "200+", label: "Projets réalisés" },
  { value: "50+", label: "Clients satisfaits" },
  { value: "15+", label: "Experts créatifs" },
]

const values = [
  { icon: Target, title: "Excellence", desc: "Nous visons le plus haut niveau de qualité dans chaque projet." },
  { icon: Heart, title: "Passion", desc: "Chaque ligne de code et chaque pixel est pensé avec soin." },
  { icon: Award, title: "Innovation", desc: "Nous restons à la pointe des technologies pour vous offrir le meilleur." },
  { icon: Clock, title: "Fiabilité", desc: "Respect des délais et communication transparente tout au long du projet." },
]

const team = [
  { name: "Sophie Martin", role: "Directrice Créative", initials: "SM" },
  { name: "Thomas Dubois", role: "Lead Développeur", initials: "TD" },
  { name: "Emma Petit", role: "Designer UX/UI", initials: "EP" },
  { name: "Lucas Bernard", role: "Chef de Projet", initials: "LB" },
]

export default function About() {
  return (
    <>
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">À propos</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Nous donnons vie à vos <span className="text-primary">idées digitales</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Depuis 2018, notre agence accompagne les entreprises dans leur transformation 
              digitale. Nous croyons en un web plus beau, plus rapide et plus accessible.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre équipe de passionnés combine créativité et expertise technique pour 
              créer des expériences utilisateur mémorables qui génèrent de l'impact.
            </p>
            <Link to="/contact">
              <Button size="lg" className="gap-2">
                Travaillons ensemble <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-0 bg-muted/30 text-center p-6">
                <CardContent className="p-0">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 border-t">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos valeurs</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Ce qui nous définit et nous pousse à nous dépasser chaque jour.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="border-0 bg-background shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mx-auto mb-5">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre équipe</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Des talents passionnés réunis autour d'une même vision.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <Card key={member.name} className="border-0 bg-muted/20 text-center hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold mx-auto mb-4">
                  {member.initials}
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <Card className="border-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-8 md:p-12">
          <CardContent className="p-0">
            <Quote className="h-8 w-8 opacity-50 mb-4" />
            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 max-w-3xl">
              "Travailler avec cette équipe a complètement transformé notre présence en ligne. 
              Leur professionnalisme et leur créativité ont dépassé nos attentes."
            </blockquote>
            <div>
              <p className="font-semibold">Jean Dupont</p>
              <p className="text-sm text-primary-foreground/70">CEO, TechCorp</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}
