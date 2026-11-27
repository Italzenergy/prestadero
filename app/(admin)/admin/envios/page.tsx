import type { Metadata } from "next";
import styles from "../Admin.module.css";

export const metadata: Metadata = { title: "Envíos - Admin" };

export default function AdminEnviosPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Envíos</h1>
      <p className={styles.subtitle}>Desembolsos y transferencias a los clientes.</p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          Se conectará al endpoint de administración de envíos.
        </p>
      </div>
    </div>
  );
}
