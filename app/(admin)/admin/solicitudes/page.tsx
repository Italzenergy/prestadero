import type { Metadata } from "next";
import styles from "../Admin.module.css";

export const metadata: Metadata = { title: "Solicitudes - Admin" };

export default function AdminSolicitudesPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Solicitudes</h1>
      <p className={styles.subtitle}>
        Solicitudes de crédito recibidas por el formulario público.
      </p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          Se conectará al endpoint <code>GET /api/public/solicitudes</code> del
          backend de solicitudes.
        </p>
      </div>
    </div>
  );
}
