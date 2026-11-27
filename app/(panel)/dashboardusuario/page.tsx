import type { Metadata } from "next";
import styles from "../Panel.module.css";

export const metadata: Metadata = { title: "Mi crédito" };

export default function DashboardUsuarioPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Mi crédito</h1>
      <p className={styles.subtitle}>
       Consulta el estado de tus créditos, pagos y documentos.
      </p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          Aquí verás el detalle de tus créditos y tu próximo pago.
        </p>
      </div>
    </div>
  );
}
