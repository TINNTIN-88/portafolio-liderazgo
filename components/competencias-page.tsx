"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Video, Presentation, FolderOpen, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { SectionHeader } from "@/components/section-header"
import { competencies } from "@/lib/data"

const getEvidenceIcon = (type: string) => {
  switch (type) {
    case "video":
      return Video
    case "presentacion":
      return Presentation
    case "documento":
      return FileText
    default:
      return FolderOpen
  }
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Liderazgo":
      return "from-blue-500/20 to-cyan-500/20"
    case "Comunicación":
      return "from-purple-500/20 to-pink-500/20"
    case "Colaboración":
      return "from-green-500/20 to-teal-500/20"
    case "Gestión":
      return "from-orange-500/20 to-amber-500/20"
    default:
      return "from-primary/20 to-accent/20"
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function CompetenciasPage() {
  const [selectedCompetency, setSelectedCompetency] = useState<typeof competencies[0] | null>(null)

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Competencias de Liderazgo"
          subtitle="Competencias desarrolladas a través de las actividades del curso"
        />

        {/* Competencies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {competencies.map((competency) => (
            <motion.div key={competency.id} variants={itemVariants}>
              <Card
                className={`p-6 h-full cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br ${getCategoryColor(competency.category)} border-2 border-transparent hover:border-primary/30 rounded-3xl`}
                onClick={() => setSelectedCompetency(competency)}
              >
                <div className="flex items-start justify-between mb-4">
                  <Badge className="rounded-full px-3 py-1 bg-background/80 text-foreground border-0">
                    {competency.category}
                  </Badge>
                  <Sparkles className="h-5 w-5 text-primary/50" />
                </div>

                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {competency.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-5 line-clamp-2">
                  {competency.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Nivel de Desarrollo</span>
                    <span className="text-primary font-semibold">{competency.level}%</span>
                  </div>
                  <Progress value={competency.level} className="h-3 rounded-full" />
                </div>

                {/* Related Activities */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Actividades relacionadas:</p>
                  <div className="flex flex-wrap gap-2">
                    {competency.relatedActivities?.map((activity, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 bg-background/60 rounded-full text-foreground"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedCompetency && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedCompetency(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className={`bg-card border border-border rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`p-8 bg-gradient-to-br ${getCategoryColor(selectedCompetency.category)} rounded-t-3xl`}>
                  <div className="flex items-start justify-between mb-4">
                    <Badge className="rounded-full px-4 py-1.5 bg-background/80 text-foreground border-0">
                      {selectedCompetency.category}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-background/80 hover:bg-background rounded-full"
                      onClick={() => setSelectedCompetency(null)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <h2 className="text-2xl font-bold text-card-foreground mb-2">
                    {selectedCompetency.name}
                  </h2>
                  <p className="text-muted-foreground">
                    {selectedCompetency.description}
                  </p>
                </div>

                <div className="p-8 space-y-6">
                  {/* Progress */}
                  <div className="bg-muted/30 rounded-2xl p-5">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="font-medium text-card-foreground">Nivel de Desarrollo</span>
                      <span className="text-primary font-bold text-lg">{selectedCompetency.level}%</span>
                    </div>
                    <Progress value={selectedCompetency.level} className="h-4 rounded-full" />
                  </div>

                  {/* Related Activities */}
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-3">Actividades Relacionadas</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCompetency.relatedActivities?.map((activity, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Evidences */}
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-4">Evidencias Asociadas</h3>
                    <div className="space-y-3">
                      {selectedCompetency.evidences.map((evidence) => {
                        const Icon = getEvidenceIcon(evidence.type)
                        return (
                          <div
                            key={evidence.id}
                            className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors"
                          >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium text-card-foreground">
                                {evidence.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {evidence.description}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
