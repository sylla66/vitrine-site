import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const posts = [
  {
    id: 1,
    slug: "tendances-design-web-2026",
    title: "Les tendances du design web en 2026",
    content: `
      <p>L'année 2026 marque un tournant dans l'histoire du design web. Les tendances évoluent, les technologies progressent, et les attentes des utilisateurs n'ont jamais été aussi élevées. Dans cet article, nous explorons les grandes tendances qui façonnent le paysage digital cette année.</p>
      
      <h2>Le minimalisme fonctionnel</h2>
      <p>Le minimalisme n'est pas mort, il s'est réinventé. Fini le "flat design" austère, place à un minimalisme chaleureux et expressif. Les interfaces respirent, les espaces négatifs sont pensés, et chaque élément a une raison d'être. Cette approche améliore non seulement l'esthétique mais aussi la performance et l'accessibilité.</p>
      
      <h2>Les animations au service de l'expérience</h2>
      <p>Les micro-interactions et les animations subtiles sont devenues indispensables. Elles guident l'utilisateur, fournissent du feedback et rendent l'expérience plus agréable. Les transitions fluides entre les pages, les effets de parallaxe et les chargements progressifs contribuent à une sensation de qualité supérieure.</p>
      
      <h2>La typographie comme élément central</h2>
      <p>Les typographies audacieuses et expressives prennent une place centrale dans le design. Les polices variables permettent une flexibilité maximale, et les associations de polices deviennent plus créatives. La typographie n'est plus un simple support textuel mais un véritable élément visuel.</p>
      
      <h2>L'accessibilité avant tout</h2>
      <p>En 2026, l'accessibilité n'est plus une option. Les normes WCAG 2.2 sont devenues la référence, et les designers intègrent l'accessibilité dès la phase de conception. Contrastes élevés, navigation au clavier, textes alternatifs : ces éléments sont désormais systématiques.</p>
    `,
    category: "Design",
    author: "Sophie Martin",
    authorRole: "Directrice Créative",
    date: "5 Juillet 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1200&q=80",
  },
  {
    id: 2,
    slug: "optimiser-performance-site",
    title: "Comment optimiser la performance de votre site web",
    content: `
      <p>La performance d'un site web est un facteur critique pour le succès en ligne. Un site lent fait fuir les visiteurs, dégrade le référencement et réduit les conversions. Voici les techniques essentielles pour optimiser votre site.</p>
      
      <h2>Optimisation des images</h2>
      <p>Les images représentent souvent plus de 50% du poids d'une page. Utilisez des formats modernes comme WebP ou AVIF, compressez vos images sans perte visible, et implémentez le chargement paresseux (lazy loading) pour les images hors de la fenêtre visible.</p>
      
      <h2>Minimisation des ressources</h2>
      <p>Minifiez vos fichiers CSS, JavaScript et HTML. Supprimez le code inutilisé, combinez les fichiers quand c'est pertinent, et utilisez le code splitting pour ne charger que ce qui est nécessaire.</p>
      
      <h2>Mise en cache intelligente</h2>
      <p>Utilisez les en-têtes de cache HTTP, les service workers pour les PWA, et les CDN pour servir votre contenu depuis des serveurs proches de vos utilisateurs. La mise en cache réduit considérablement les temps de chargement pour les visiteurs réguliers.</p>
      
      <h2>Monitoring et amélioration continue</h2>
      <p>Utilisez des outils comme Lighthouse, PageSpeed Insights et WebPageTest pour mesurer vos performances. Mettez en place un monitoring continu et définissez des budgets de performance pour votre équipe.</p>
    `,
    category: "Performance",
    author: "Thomas Dubois",
    authorRole: "Lead Développeur",
    date: "28 Juin 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
  },
]

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug) || posts[0]

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Retour aux articles
      </Link>

      <article className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" /> {post.author}
            </span>
          </div>
        </div>

        <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-10">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:mt-10 prose-headings:mb-4 prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <Separator className="my-10" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
              {post.author.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="font-semibold text-sm">{post.author}</p>
              <p className="text-xs text-muted-foreground">{post.authorRole}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" /> Partager
          </Button>
        </div>
      </article>
    </div>
  )
}
