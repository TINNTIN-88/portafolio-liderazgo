import { Metadata } from "next"
import { Suspense } from "react"
import { GaleriaPage } from "@/components/galeria-page"

export const metadata: Metadata = {
  title: "Galería de Evidencias - Portafolio Martin Tax",
  description: "Colección visual de proyectos, documentos y logros académicos.",
}

export default function Page() {
  return (
    <Suspense fallback={<div>Cargando galería...</div>}>
      <GaleriaPage />
    </Suspense>
  )
}