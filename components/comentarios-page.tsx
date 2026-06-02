"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, MessageCircle, AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SectionHeader } from "@/components/section-header"
import { addComment, subscribeToComments, isFirebaseConfigured, type Comment } from "@/lib/firebase"
import { mockComments } from "@/lib/data"
import { Timestamp } from "firebase/firestore"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

function formatDate(date: Date | Timestamp): string {
  const jsDate = date instanceof Timestamp ? date.toDate() : date
  return jsDate.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function ComentariosPage() {
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState<Comment[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errors, setErrors] = useState({ name: "", comment: "" })

  useEffect(() => {
    if (isFirebaseConfigured) {
      const unsubscribe = subscribeToComments((fetchedComments) => {
        setComments(fetchedComments)
      })
      return () => unsubscribe()
    } else {
      // Use mock data if Firebase is not configured
      setComments(mockComments as Comment[])
    }
  }, [])

  const validateForm = () => {
    const newErrors = { name: "", comment: "" }
    let isValid = true

    if (!name.trim()) {
      newErrors.name = "El nombre es obligatorio"
      isValid = false
    } else if (name.trim().length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres"
      isValid = false
    }

    if (!comment.trim()) {
      newErrors.comment = "El comentario es obligatorio"
      isValid = false
    } else if (comment.trim().length < 10) {
      newErrors.comment = "El comentario debe tener al menos 10 caracteres"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus("idle")

    if (isFirebaseConfigured) {
      const success = await addComment(name.trim(), comment.trim())
      
      if (success) {
        setSubmitStatus("success")
        setName("")
        setComment("")
        setTimeout(() => setSubmitStatus("idle"), 3000)
      } else {
        setSubmitStatus("error")
      }
    } else {
      // Simulate adding comment for demo purposes
      const newComment: Comment = {
        id: Date.now().toString(),
        name: name.trim(),
        comment: comment.trim(),
        createdAt: new Date(),
      }
      setComments((prev) => [newComment, ...prev])
      setSubmitStatus("success")
      setName("")
      setComment("")
      setTimeout(() => setSubmitStatus("idle"), 3000)
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Comentarios"
          subtitle="Deja tu opinión sobre mi portafolio de evidencias"
        />

        {!isFirebaseConfigured && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <Alert className="bg-amber-500/10 border-amber-500/30">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-700 dark:text-amber-400">
                Firebase no está configurado. Los comentarios se muestran como ejemplo y no se guardarán permanentemente.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-6 md:p-8 bg-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-card-foreground">
                  Dejar un Comentario
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-card-foreground">
                    Nombre <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre completo"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }))
                    }}
                    className={`mt-2 ${errors.name ? "border-destructive" : ""}`}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="comment" className="text-card-foreground">
                    Comentario <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="comment"
                    placeholder="Escribe tu comentario sobre el portafolio..."
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value)
                      if (errors.comment) setErrors((prev) => ({ ...prev, comment: "" }))
                    }}
                    className={`mt-2 min-h-[120px] ${errors.comment ? "border-destructive" : ""}`}
                  />
                  {errors.comment && (
                    <p className="text-sm text-destructive mt-1">{errors.comment}</p>
                  )}
                </div>

                <AnimatePresence>
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Alert className="bg-green-500/10 border-green-500/30">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-700 dark:text-green-400">
                          ¡Comentario enviado exitosamente!
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Error al enviar el comentario. Inténtalo de nuevo.
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar Comentario
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Comments List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Comentarios Recientes
              </h2>
              <span className="text-sm text-muted-foreground">
                {comments.length} comentario{comments.length !== 1 ? "s" : ""}
              </span>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4 max-h-[600px] overflow-y-auto pr-2"
            >
              <AnimatePresence>
                {comments.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-muted-foreground"
                  >
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Aún no hay comentarios.</p>
                    <p className="text-sm">¡Sé el primero en comentar!</p>
                  </motion.div>
                ) : (
                  comments.map((c) => (
                    <motion.div
                      key={c.id}
                      variants={itemVariants}
                      layout
                    >
                      <Card className="p-5 bg-card hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="text-primary font-semibold">
                              {c.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h3 className="font-medium text-card-foreground truncate">
                                {c.name}
                              </h3>
                              <span className="text-xs text-muted-foreground shrink-0">
                                {formatDate(c.createdAt)}
                              </span>
                            </div>
                            <p className="text-muted-foreground text-sm">
                              {c.comment}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
