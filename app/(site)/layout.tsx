import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

/**
 * Layout del sitio publico (landing, solicitud de credito y documentos legales).
 * Monta la navbar fija y el footer.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "calc(100vh - 200px)" }}>{children}</main>
      <Footer />
    </>
  );
}
