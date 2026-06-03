"use client"

import Image from "next/image"

import { motion } from "framer-motion"
import { MapPin, Mail, Phone, Calendar, Briefcase, Heart, Book, GraduationCap, Guitar, Sparkles, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SectionHeader } from "@/components/section-header"
import { studentData } from "@/lib/data"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function PresentacionPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">

            <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-xl shrink-0">
              <Image
                src="/images/profile.jpg"
                alt="Martin David Tax Gutiérrez"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Basic Info */}
            <div className="text-center lg:text-left flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {studentData.name}
              </h1>
              <p className="text-muted-foreground text-lg mb-6 max-w-2xl text-pretty">
                {studentData.bio}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {studentData.location}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href={`mailto:${studentData.email}`} className="hover:text-primary transition-colors">
                    {studentData.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  {studentData.phone}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Academic Info */}
        <section className="mb-16">
          <SectionHeader
            title="Formación Académica"
            subtitle="Mi trayectoria y desarrollo académico"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div variants={itemVariants}>
              <Card className="p-6 h-full bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Carrera</h3>
                </div>
                <p className="text-muted-foreground">{studentData.career}</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 h-full bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Universidad</h3>
                </div>
                <p className="text-muted-foreground">{studentData.university}</p>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <SectionHeader
            title="Línea de Tiempo Académica"
            subtitle="Hitos importantes en mi formación"
          />

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {studentData.timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  variants={itemVariants}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`} />
                  
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 shadow-md" />
                  
                  <Card className="flex-1 p-6 ml-12 md:ml-0 bg-card">
                    <span className="text-primary font-bold text-lg">{item.year}</span>
                    <h3 className="font-semibold text-card-foreground mt-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Interests */}
        <section className="mb-16">
          <SectionHeader
            title="Intereses"
            subtitle="Áreas que me apasionan"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div variants={itemVariants}>
              <Card className="p-6 h-full bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Book className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Intereses Académicos</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {studentData.academicInterests.map((interest) => (
                    <Badge key={interest} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 h-full bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Intereses Personales</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {studentData.personalInterests.map((interest) => (
                    <Badge key={interest} variant="outline">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* Skills */}
        <section>
          <SectionHeader
            title="Habilidades"
            subtitle="Competencias técnicas y blandas"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Technical Skills */}
            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Habilidades Técnicas</h3>
                </div>
                <div className="space-y-4">
                  {studentData.technicalSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-card-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Soft Skills */}
            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Habilidades Blandas</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {studentData.softSkills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 p-3 rounded-lg bg-secondary"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm text-secondary-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
