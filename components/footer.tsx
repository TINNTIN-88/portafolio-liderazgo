import Link from "next/link"
import { GraduationCap, Mail, MapPin, Phone, Github, Linkedin, Twitter } from "lucide-react"
import { studentData } from "@/lib/data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg text-foreground">{studentData.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Portafolio de evidencias académicas presentando mi aprendizaje, competencias y reflexiones durante mi formación universitaria.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contacto</h3>
            <div className="space-y-2">
              <a
                href={`mailto:${studentData.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                {studentData.email}
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                {studentData.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {studentData.location}
              </div>
            </div>
          </div>

          {/* University */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Universidad</h3>
            <p className="text-sm text-muted-foreground">{studentData.university}</p>
            <p className="text-sm text-muted-foreground">{studentData.career}</p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {studentData.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Desarrollado con Next.js, TypeScript y Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
