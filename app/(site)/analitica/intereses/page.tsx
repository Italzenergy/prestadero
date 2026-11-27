import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Intereses" };

export default function Page() {
  return <ComingSoon title="Intereses" description="Aquí publicaremos el análisis de tasas, rangos y costos de crédito de Prestadero para que compares con total transparencia." />;
}
