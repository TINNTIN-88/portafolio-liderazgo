"use client"

import { motion } from "framer-motion"
import { BookOpen, Target, Trophy, Lightbulb, Rocket, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SectionHeader } from "@/components/section-header"
import { reflectionContent } from "@/lib/data"

const sectionIcons = [BookOpen, Trophy, Lightbulb, Target, Rocket]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function ReflexionPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeader
          title={reflectionContent.title}
          subtitle={reflectionContent.introduction}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {reflectionContent.sections.map((section, index) => {
            const Icon = sectionIcons[index % sectionIcons.length]
            return (
              <motion.div key={section.title} variants={itemVariants}>
                <Card className="p-8 bg-card hover:shadow-lg transition-shadow rounded-2xl">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-card-foreground mb-4">
                        {section.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed text-pretty">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Este portafolio representa no solo mi trabajo académico, sino también mi crecimiento 
            personal y profesional. Cada evidencia, cada competencia desarrollada, es un paso 
            más en mi camino hacia la excelencia.
          </p>
        </motion.div>

        {/* Seneca Quote - At the end as conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <Card className="p-8 md:p-10 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 border-2 border-primary/20 rounded-3xl">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Quote className="h-8 w-8 text-primary" />
              </div>
              <blockquote>
                <p className="text-2xl md:text-3xl font-medium text-foreground mb-4 italic text-pretty leading-relaxed">
                  {'"'}{reflectionContent.senecaQuote}{'"'}
                </p>
                <footer className="text-lg text-primary font-semibold">
                  — Séneca
                </footer>
              </blockquote>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
