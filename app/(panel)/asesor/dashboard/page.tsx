import type { Metadata } from "next";
import styles from "../../Panel.module.css";

export const metadata: Metadata = { title: "Dashboard - Asesor" };

export default function AsesorDashboardPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Panel del asesor</h1>
      <p className={styles.subtitle}>
        Gestiona las solicitudes asignadas a tu cartera de clientes.
      </p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          El historial de clientes y la gestión de tareas del asesor se
          conectarán al backend de asesoría.
        </p>
      </div>
    </div>
  );
}
