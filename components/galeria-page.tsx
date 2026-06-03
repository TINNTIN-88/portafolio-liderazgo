"use client"

export const dynamic = "force-dynamic"
import Image from "next/image"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { X, Target, Heart, Lightbulb, Sparkles, BookOpen, Users, TrendingUp, FileText, Award } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { evidenceGallery } from "@/lib/data"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
}

export function GaleriaPage() {
  const searchParams = useSearchParams()
  const [selectedEvidence, setSelectedEvidence] = useState<typeof evidenceGallery[0] | null>(null)

  // Open modal if activity param is present
  useEffect(() => {
    const activityId = searchParams.get("activity")
    if (activityId) {
      const evidence = evidenceGallery.find(e => e.id === activityId)
      if (evidence) {
        setSelectedEvidence(evidence)
      }
    }
  }, [searchParams])

  // Render modal content based on activity type
  const renderModalContent = (evidence: typeof evidenceGallery[0]) => {
    if (evidence.id === "autocoaching-proposito") {
      return (
        <div className="p-6 md:p-8 space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Descripción de la Actividad
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {evidence.description}
            </p>
          </div>

          {/* Objectives */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Objetivos</h3>
            </div>
            <ul className="space-y-2">
              {evidence.objectives?.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Award className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground">Aprendizajes Obtenidos</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.learnings}
            </p>
          </div>

          {/* Leadership Connection */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Relación con el Liderazgo</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.leadershipConnection}
            </p>
          </div>

          {/* Reflection */}
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Reflexión Personal</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.reflection}
            </p>
          </div>
        </div>
      )
    }

    if (evidence.id === "tomando-riendas") {
      return (
        <div className="p-6 md:p-8 space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Descripción de la Actividad
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {evidence.description}
            </p>
          </div>

          {/* Objectives */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Objetivos</h3>
            </div>
            <ul className="space-y-2">
              {evidence.objectives?.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Award className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground">Aprendizajes Obtenidos</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.learnings}
            </p>
          </div>

          {/* Leadership Connection */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Relación con el Liderazgo</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.leadershipConnection}
            </p>
          </div>

          {/* Reflection */}
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Reflexión Personal</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.reflection}
            </p>
          </div>
        </div>
      )
    }

    if (evidence.id === "tipos-lider") {
      return (
        <div className="p-6 md:p-8 space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Descripción de la Actividad
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {evidence.description}
            </p>
          </div>

          {/* Objectives */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Objetivos</h3>
            </div>
            <ul className="space-y-2">
              {evidence.objectives?.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Award className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground">Aprendizajes Obtenidos</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.learnings}
            </p>
          </div>

          {/* Practical Application */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Aplicación Práctica</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.practicalApplication}
            </p>
          </div>

          {/* Reflection */}
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Reflexión Personal</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.reflection}
            </p>
          </div>
        </div>
      )
    }

    // Default content
    return (
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <p className="text-muted-foreground leading-relaxed">
            {evidence.description}
          </p>
        </div>
        {evidence.objectives && (
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Objetivos</h3>
            </div>
            <ul className="space-y-2">
              {evidence.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>
        )}
        {evidence.reflection && (
          <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">Reflexión</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {evidence.reflection}
            </p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Galería de Evidencias"
          subtitle="Explora las actividades realizadas durante el curso de liderazgo"
        />

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {evidenceGallery.map((evidence) => (
            <motion.div key={evidence.id} variants={itemVariants}>
              <Card
                className="overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-card border-2 border-transparent hover:border-primary/30 rounded-3xl"
                onClick={() => setSelectedEvidence(evidence)}
              >
                {/* Preview Area */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                  <Sparkles className="h-16 w-16 text-primary/40 group-hover:text-primary/70 transition-all duration-300 group-hover:scale-110" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium text-primary">
                      {evidence.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {evidence.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {evidence.description}
                  </p>
                  <Button variant="outline" size="sm" className="w-full rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Ver detalles
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedEvidence && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedEvidence(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-card border border-border rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header with image placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary/30 via-accent/30 to-primary/20 flex items-center justify-center relative">
                  <Image
                    src={selectedEvidence.image}
                    alt={selectedEvidence.title}
                    fill
                    className="object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4 bg-background/80 hover:bg-background rounded-full shadow-lg"
                    onClick={() => setSelectedEvidence(null)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-card to-transparent">
                    <span className="inline-block px-4 py-1 bg-primary/20 backdrop-blur-sm rounded-full text-sm font-medium text-primary mb-2">
                      {selectedEvidence.category}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-card-foreground">
                      {selectedEvidence.title}
                    </h2>
                  </div>
                </div>

                {/* Render content based on activity */}
                {renderModalContent(selectedEvidence)}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
