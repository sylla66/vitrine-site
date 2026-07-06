import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, Shield, Zap, BarChart3, Image, Play, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Carousel from "@/components/ui/carousel"
import { useState } from "react"

function VideoEmbed({ videoId, title }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted shadow-lg group cursor-pointer">
      {loaded ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` }}
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-xl group-hover:bg-white group-hover:scale-110 transition-all duration-300">
              <Play className="h-8 w-8 fill-current text-primary ml-1" />
            </div>
          </div>
          <button
            onClick={() => setLoaded(true)}
            className="absolute inset-0"
            aria-label={`Lire ${title}`}
          />
        </>
      )}
    </div>
  )
}
const features = [
  {
    icon: Zap,
    title: "Performance",
    desc: "Temps de chargement ultra-rapides pour une expérience utilisateur fluide.",
  },
  {
    icon: Shield,
    title: "Sécurité",
    desc: "Protection avancée des données et certifications de sécurité.",
  },
  {
    icon: Sparkles,
    title: "Design moderne",
    desc: "Interfaces épurées et animations fluides qui captivent vos visiteurs.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Suivez vos performances avec des tableaux de bord intuitifs.",
  },
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="container mx-auto px-4 py-24 md:py-36 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
              ✨ Nouveau — Découvrez nos dernières innovations
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6">
              Créons ensemble
              <span className="text-primary"> l'exception </span>
              digitale
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Nous transformons vos idées en expériences numériques remarquables. 
              Design, technologie et innovation au service de votre vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="gap-2 w-full sm:w-auto">
                  Démarrer un projet <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Nos services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pourquoi nous choisir</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Nous combinons expertise technique et créativité pour donner vie à vos projets.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 bg-background shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">Mot du DG</Badge>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-start">
              <div className="md:col-span-2 flex justify-center md:justify-start">
                <div className="relative">
                  <div className="h-48 w-48 md:h-56 md:w-56 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground shadow-xl">
                    <span className="text-6xl font-bold">SM</span>
                  </div>
                  <div className="absolute -bottom-3 -right-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg">
                    <Quote className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Ma vision pour <span className="text-primary">l'excellence</span> digitale
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Depuis la création de Vitrine, notre mission est restée la même : 
                    repousser les limites du possible pour offrir à nos clients des expériences 
                    digitales qui marquent les esprits. Chaque projet est pour nous une 
                    opportunité de réinventer les standards.
                  </p>
                  <p>
                    Nous croyons en une approche où la technologie sert la créativité, où 
                    chaque détail compte, et où la satisfaction de nos clients est notre 
                    plus belle récompense. Notre équipe de talents passionnés travaille 
                    chaque jour pour transformer vos ambitions en réalité.
                  </p>
                  <p className="font-medium text-foreground">
                    L'innovation n'est pas une destination, c'est un voyage que nous 
                    faisons ensemble.
                  </p>
                </div>
                <Separator className="my-6" />
                <div className="flex flex-col md:flex-row items-center gap-2 md:items-baseline">
                  <span className="font-bold text-foreground text-lg">Sophie Martin</span>
                  <span className="hidden md:block text-muted-foreground mx-2">—</span>
                  <span className="text-sm text-muted-foreground">Directrice Générale, Vitrine</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Play className="h-3 w-3 mr-1" /> Portfolio
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos réalisations en images</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Un aperçu de nos projets récents, du concept à la livraison.
            </p>
          </div>
          <Carousel
            className="max-w-5xl mx-auto"
            items={[
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
                caption: "Dashboard Analytics",
                description: "Interface d'analyse de données pour une startup fintech",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
                caption: "Site e-commerce",
                description: "Plateforme de vente en ligne avec expérience immersive",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
                caption: "Application web",
                description: "Solution SaaS de gestion de projet collaboratif",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80",
                caption: "Design d'application mobile",
                description: "Application mobile de fitness avec suivi en temps réel",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&q=80",
                caption: "Refonte de marque",
                description: "Identité visuelle complète pour une marque de luxe",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80",
                caption: "ERP sur mesure",
                description: "Logiciel de gestion d'entreprise développé sur mesure",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1200&q=80",
                caption: "Branding & Identité",
                description: "Création de charte graphique et supports de communication",
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80",
                caption: "Application mobile",
                description: "App de livraison avec tracking GPS en temps réel",
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center mb-12">
            <Badge className="mb-4">
              <Play className="h-3 w-3 mr-1" /> Vidéo de démonstration
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Découvrez notre savoir-faire en action</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Un aperçu de notre processus créatif et de nos réalisations.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <VideoEmbed videoId="g6ngbFZUI2I" title="Showreel Vitrine" />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12 text-primary-foreground text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à donner vie à votre projet ?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8 text-lg">
            Parlons de votre vision et construisons quelque chose d'exceptionnel ensemble.
          </p>
          <Link to="/contact">
            <Button variant="secondary" size="lg" className="gap-2">
              Contactez-nous <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
