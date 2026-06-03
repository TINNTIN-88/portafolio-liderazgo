"use client"

import Image from "next/image"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, BookOpen, Users, Award, FileText, MessageSquare, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { SectionHeader } from "@/components/section-header"
import { studentData, featuredActivities } from "@/lib/data"

const features = [
  {
    icon: BookOpen,
    title: "Presentación",
    description: "Conoce mi perfil académico, formación y trayectoria.",
    href: "/presentacion",
  },
  {
    icon: Award,
    title: "Competencias",
    description: "Explora las competencias de liderazgo desarrolladas.",
    href: "/competencias",
  },
  {
    icon: FileText,
    title: "Evidencias",
    description: "Galería visual de actividades y proyectos realizados.",
    href: "/galeria",
  },
  {
    icon: Star,
    title: "Reflexión",
    description: "Mi análisis sobre el proceso de aprendizaje.",
    href: "/reflexion",
  },
  {
    icon: MessageSquare,
    title: "Comentarios",
    description: "Deja tu opinión sobre mi portafolio.",
    href: "/valoracion",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center pt-20 bg-gradient-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Profile Image Placeholder */}
           <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden shadow-xl ring-4 ring-background"
          >
            <Image
              src="/images/profile.jpg"
              alt="Martin Tax"
              fill
              className="object-cover"
              priority
            />
              MT
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-medium mb-3 text-sm"
            >
              {studentData.university}
            </motion.p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              Portafolio de Evidencias
            </h1>

            <p className="text-lg text-foreground mb-2">
              {studentData.name}
            </p>

            <p className="text-muted-foreground max-w-xl mx-auto mb-6 text-pretty">
              Una compilación de mi aprendizaje en liderazgo, competencias desarrolladas y reflexiones personales.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-3"
            >
              <Button asChild size="lg" className="gap-2 rounded-full shadow-lg">
                <Link href="/galeria">
                  Ver Actividades
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link href="/competencias">Ver Competencias</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <ScrollIndicator />
      </section>

      {/* Featured Activities Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Actividades Destacadas"
            subtitle="Explora las principales actividades realizadas durante el curso"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featuredActivities.map((activity, index) => (
              <motion.div key={activity.id} variants={itemVariants}>
                <Link href={`/galeria?activity=${activity.id}`}>
                  <Card className="overflow-hidden h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-card border-2 border-transparent hover:border-primary/30 rounded-2xl">
                    {/* Image Placeholder */}
                    <div className="aspect-video bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      <Sparkles className="h-12 w-12 text-primary/50 group-hover:text-primary transition-colors" />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                        {activity.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {activity.description}
                      </p>
                      <Button variant="ghost" size="sm" className="gap-2 rounded-full text-primary hover:bg-primary/10">
                        Ver actividad
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Navigation Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Explora el Portafolio"
            subtitle="Navega por las diferentes secciones"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <Link href={feature.href}>
                  <Card className="p-5 h-full hover:shadow-lg transition-all duration-300 hover:border-primary/50 group bg-card rounded-2xl text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-3 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors mx-auto">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-card-foreground mb-1 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
              ¿Quieres dejar tu comentario?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-6 text-pretty">
              Tu retroalimentación es muy valiosa para mi desarrollo.
            </p>
            <Button asChild size="lg" className="gap-2 rounded-full shadow-lg">
              <Link href="/valoracion">
                Dejar un Comentario
                <MessageSquare className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
