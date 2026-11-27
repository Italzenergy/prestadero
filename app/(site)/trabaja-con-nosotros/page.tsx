import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Trabaja con nosotros" };

export default function Page() {
  return (
    <ComingSoon
      title="Trabaja con nosotros"
      description="Estamos creciendo: aquí publicaremos todas las vacantes abiertas del equipo de Prestadero."
    />
  );
}
