import { Metadata } from "next"
import { ReflexionPage } from "@/components/reflexion-page"

export const metadata: Metadata = {
  title: "Reflexión Holística - Portafolio Martin Tax",
  description: "Mi análisis holístico sobre el proceso de aprendizaje, desafíos enfrentados y logros obtenidos.",
}

export default function Page() {
  return <ReflexionPage />
}
