import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Ayuda al usuario" };

export default function Page() {
  return <ComingSoon title="Ayuda al usuario" description="Estamos preparando una guía paso a paso para que resuelvas tus dudas y completes tu solicitud sin necesidad de llamar." />;
}
