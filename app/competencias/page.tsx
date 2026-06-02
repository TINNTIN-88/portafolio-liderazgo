import { Metadata } from "next"
import { CompetenciasPage } from "@/components/competencias-page"

export const metadata: Metadata = {
  title: "Competencias y Evidencias - Portafolio Martin Tax",
  description: "Explora las competencias desarrolladas durante mi formación académica con sus respectivas evidencias.",
}

export default function Page() {
  return <CompetenciasPage />
}
