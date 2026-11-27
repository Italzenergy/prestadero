import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Acerca de nosotros" };

export default function Page() {
  return <ComingSoon title="Acerca de nosotros" description="Conoce la historia, el equipo y el propósito de Prestadero: Democratizar el acceso al crédito para que todos puedan comprar en sus marcas favoritas y pagar hasta en 24 cuotas." />;
}
