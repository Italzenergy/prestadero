import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Análisis de créditos" };

export default function Page() {
  return <ComingSoon title="Análisis de créditos" description="Próximamente publicaremos nuestros datos de crédito: créditos otorgados, plazos promedio y comportamiento de pago de los clientes." />;
}
