"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, MessageCircle, User, Calendar, Loader2, Quote, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SectionHeader } from "@/components/section-header"
import { db, isFirebaseConfigured } from "@/lib/firebase"
import { collection, addDoc, onSnapshot, query, orderBy, Timestamp } from "firebase/firestore"
import { peerEvaluations } from "@/lib/data"

interface Comment {
  id: string
  name: string
  comment: string
  createdAt: Date
}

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

export function ValoracionPage() {
  const [comments, setComments] = useState<Comment[]>([])
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [usingMockData, setUsingMockData] = useState(false)

  // Load comments from Firebase
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setComments([])
      setIsLoading(false)
      setUsingMockData(true)
      return
    }

    const q = query(collection(db, "comments"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData: Comment[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        comment: doc.data().comment,
        createdAt: doc.data().createdAt?.toDate() || new Date(),
      }))
      setComments(commentsData)
      setIsLoading(false)
      setUsingMockData(false)
    }, (error) => {
      console.error("Error fetching comments:", error)
      setComments([])
      setIsLoading(false)
      setUsingMockData(true)
    })

    return () => unsubscribe()
  }, [])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !comment.trim()) return

    setIsSubmitting(true)

    if (usingMockData || !isFirebaseConfigured || !db) {
      const newComment: Comment = {
        id: Date.now().toString(),
        name: name.trim(),
        comment: comment.trim(),
        createdAt: new Date(),
      }
      setComments(prev => [newComment, ...prev])
      setName("")
      setComment("")
      setIsSubmitting(false)
      return
    }

    try {
      await addDoc(collection(db, "comments"), {
        name: name.trim(),
        comment: comment.trim(),
        createdAt: Timestamp.now(),
      })
      setName("")
      setComment("")
    } catch (error) {
      console.error("Error adding comment:", error)
      const newComment: Comment = {
        id: Date.now().toString(),
        name: name.trim(),
        comment: comment.trim(),
        createdAt: new Date(),
      }
      setComments(prev => [newComment, ...prev])
      setName("")
      setComment("")
    } finally {
      setIsSubmitting(false)
    }
  }, [name, comment, usingMockData])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const getTimeAgo = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return "Hoy"
    if (diffDays === 1) return "Ayer"
    if (diffDays < 7) return `Hace ${diffDays} días`
    return formatDate(date)
  }

  // Featured testimonial
  const featuredTestimonial = peerEvaluations[0]

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Valoración de Pares"
          subtitle="Opiniones y comentarios sobre mi desarrollo en el curso"
        />

        <div className="max-w-3xl mx-auto">
          {/* Featured Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Card className="p-8 md:p-10 rounded-3xl border-2 border-primary/20 shadow-xl bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 relative overflow-hidden">
              {/* Decorative quote */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="h-24 w-24 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg">
                    {featuredTestimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-card-foreground">{featuredTestimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{featuredTestimonial.role}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(featuredTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-4 text-pretty">
                  {'"'}{featuredTestimonial.comment}{'"'}
                </blockquote>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {formatDate(new Date(featuredTestimonial.date))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Comment Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <Card className="p-6 md:p-8 rounded-3xl border-2 border-primary/20 shadow-xl bg-card/80 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground">Deja tu comentario</h3>
                  <p className="text-sm text-muted-foreground">Tu opinión es muy valiosa</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-card-foreground mb-2 block">
                    Tu nombre
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Escribe tu nombre..."
                    className="rounded-xl border-2 focus:border-primary h-12"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="comment" className="text-sm font-medium text-card-foreground mb-2 block">
                    Tu comentario
                  </Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Escribe tu comentario aquí..."
                    className="rounded-xl border-2 focus:border-primary min-h-[120px] resize-none"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting || !name.trim() || !comment.trim()}
                  className="w-full rounded-full h-12 gap-2 shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar comentario
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Comments List */}
          {comments.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">
                  Comentarios adicionales
                </h3>
                <span className="text-sm text-muted-foreground px-3 py-1 bg-muted rounded-full">
                  {comments.length} {comments.length === 1 ? "comentario" : "comentarios"}
                </span>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-4"
                >
                  <AnimatePresence mode="popLayout">
                    {comments.map((comment) => (
                      <motion.div
                        key={comment.id}
                        variants={itemVariants}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                      >
                        <Card className="p-5 rounded-2xl bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-primary/20">
                          <div className="flex items-start gap-4">
                            {/* Avatar */}
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center shrink-0 text-primary font-semibold">
                              {comment.name.charAt(0).toUpperCase()}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                                  <span className="font-medium text-card-foreground truncate">
                                    {comment.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                                  <Calendar className="h-3 w-3" />
                                  {getTimeAgo(comment.createdAt)}
                                </div>
                              </div>
                              <p className="text-muted-foreground text-sm leading-relaxed">
                                {comment.comment}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
