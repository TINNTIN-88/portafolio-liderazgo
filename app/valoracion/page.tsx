import { Metadata } from "next"
import { ValoracionPage } from "@/components/valoracion-page"

export const metadata: Metadata = {
  title: "Valoración de Pares - Portafolio Martin Tax",
  description: "Retroalimentación recibida de compañeros y profesores sobre mi desempeño académico.",
}

export default function Page() {
  return <ValoracionPage />
}
