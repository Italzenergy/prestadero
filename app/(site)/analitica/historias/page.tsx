import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Historias de vida" };

export default function Page() {
  return <ComingSoon title="Historias de vida" description="Esta sección será el espacio para las historias reales de las personas que han construido su crédito con nosotros." />;
}
