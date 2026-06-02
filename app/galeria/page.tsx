import { Metadata } from "next"
import { GaleriaPage } from "@/components/galeria-page"

export const metadata: Metadata = {
  title: "Galería de Evidencias - Portafolio Martin Tax",
  description: "Colección visual de proyectos, documentos y logros académicos.",
}

export default function Page() {
  return <GaleriaPage />
}
