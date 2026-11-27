import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Documentación" };

export default function Page() {
  return <ComingSoon title="Documentación" description="Reúne aquí los documentos de soporte del proceso de crédito: términos, condiciones, políticas de datos y formatos de autorización." />;
}
