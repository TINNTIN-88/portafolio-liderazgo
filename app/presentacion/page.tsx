import { Metadata } from "next"
import { PresentacionPage } from "@/components/presentacion-page"

export const metadata: Metadata = {
  title: "Presentación - Portafolio Martin Tax",
  description: "Conoce mi perfil académico, formación, trayectoria profesional, habilidades técnicas y blandas.",
}

export default function Page() {
  return <PresentacionPage />
}
