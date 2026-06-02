import { Metadata } from "next"
import { ComentariosPage } from "@/components/comentarios-page"

export const metadata: Metadata = {
  title: "Comentarios - Portafolio Martin Tax",
  description: "Deja tu opinión sobre mi portafolio de evidencias académicas.",
}

export default function Page() {
  return <ComentariosPage />
}
