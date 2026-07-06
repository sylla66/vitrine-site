import { useState } from "react"
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/toast"
import emailjs from "@emailjs/browser"

const contactInfo = [
  { icon: Mail, label: "Email", value: "contact@vitrine.fr" },
  { icon: Phone, label: "Téléphone", value: "+33 1 23 45 67 89" },
  { icon: MapPin, label: "Adresse", value: "75001 Paris, France" },
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      addToast({ title: "Erreur", description: "Veuillez remplir tous les champs obligatoires.", variant: "destructive" })
      return
    }

    setLoading(true)

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || "Nouveau message",
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      addToast({ title: "Message envoyé !", description: "Nous vous répondrons dans les plus brefs délais.", variant: "success" })
      setForm({ name: "", email: "", subject: "", message: "" })
    } catch (err) {
      addToast({ title: "Erreur d'envoi", description: "Une erreur est survenue. Veuillez réessayer.", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Vous avez un projet en tête ? Nous sommes là pour en parler. Remplissez le formulaire 
          ou contactez-nous directement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet *</Label>
                    <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Votre nom" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="votre@email.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Sujet</Label>
                  <Input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Sujet de votre message" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Décrivez votre projet..." required />
                </div>
                <Button type="submit" disabled={loading} className="w-full sm:w-auto gap-2">
                  {loading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours...</>
                  ) : (
                    <><Send className="h-4 w-4" /> Envoyer le message</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {contactInfo.map((info) => (
            <Card key={info.label} className="hover:shadow-md transition-all duration-300">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <info.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{info.label}</p>
                  <p className="text-sm font-medium">{info.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
