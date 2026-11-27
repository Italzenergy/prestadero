import type { Metadata } from "next";
import ComingSoon from "@/app/components/ComingSoon";

export const metadata: Metadata = { title: "Blog" };

export default function Page() {
  return <ComingSoon title="Blog" description="Pronto publicaremos aquí contenido sobre educación financiera, cultura de ahorro y tips para manejar tu crédito." />;
}
