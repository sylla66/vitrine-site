import { Link } from "react-router-dom"
import { Calendar, Clock, ArrowRight, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const posts = [
  {
    id: 1,
    slug: "tendances-design-web-2026",
    title: "Les tendances du design web en 2026",
    excerpt: "Découvrez les tendances qui façonnent le design web cette année : minimalisme, animations fluides et typographie audacieuse.",
    category: "Design",
    author: "Sophie Martin",
    date: "5 Juillet 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80",
  },
  {
    id: 2,
    slug: "optimiser-performance-site",
    title: "Comment optimiser la performance de votre site web",
    excerpt: "Des conseils pratiques pour améliorer la vitesse de chargement et l'expérience utilisateur de votre site.",
    category: "Performance",
    author: "Thomas Dubois",
    date: "28 Juin 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    id: 3,
    slug: "importance-accessibilite-numerique",
    title: "L'importance de l'accessibilité numérique",
    excerpt: "Rendre le web accessible à tous n'est plus une option. Voici pourquoi et comment s'y mettre.",
    category: "Accessibilité",
    author: "Emma Petit",
    date: "15 Juin 2026",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
  },
  {
    id: 4,
    slug: "react-vs-nextjs-choisir",
    title: "React vs Next.js : lequel choisir en 2026 ?",
    excerpt: "Un comparatif détaillé pour vous aider à choisir le bon framework pour votre projet.",
    category: "Développement",
    author: "Thomas Dubois",
    date: "2 Juin 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  },
  {
    id: 5,
    slug: "guide-seo-technique",
    title: "Guide complet du SEO technique",
    excerpt: "Maîtrisez les fondamentaux du SEO technique pour propulser votre site en tête des résultats de recherche.",
    category: "SEO",
    author: "Lucas Bernard",
    date: "20 Mai 2026",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1432889821006-31494023b4f6?w=800&q=80",
  },
  {
    id: 6,
    slug: "intelligence-artificielle-web",
    title: "Comment l'IA transforme le développement web",
    excerpt: "De la génération de code à l'optimisation UX, l'intelligence artificielle révolutionne notre métier.",
    category: "Innovation",
    author: "Sophie Martin",
    date: "10 Mai 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
]

const categories = [...new Set(posts.map((p) => p.category))]

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <Badge variant="secondary" className="mb-4">Blog</Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos articles</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Actualités, tutoriels et réflexions sur le design, le développement et l'innovation digitale.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-12">
        <Badge variant="default" className="px-4 py-1.5 text-sm cursor-pointer">Tous</Badge>
        {categories.map((cat) => (
          <Badge key={cat} variant="outline" className="px-4 py-1.5 text-sm cursor-pointer hover:bg-accent">
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="group">
            <Card className="h-full overflow-hidden border-0 bg-background shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="text-xs px-2 py-0.5">{post.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Lire <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button variant="outline" size="lg" className="gap-2">
          Voir plus d'articles <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
