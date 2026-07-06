import { Link } from "react-router-dom"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, Globe, MessageCircle, Hash } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">V</span>
              Vitrine
            </Link>
            <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
              Nous créons des expériences digitales exceptionnelles. Design moderne, 
              performance optimale et innovation au service de votre réussite.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="rounded-lg p-2 hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <Hash className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Navigation</h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Accueil" },
                { to: "/services", label: "Services" },
                { to: "/about", label: "À propos" },
                { to: "/blog", label: "Blog" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                contact@vitrine.fr
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                +33 1 23 45 67 89
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                75001 Paris, France
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Vitrine. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
