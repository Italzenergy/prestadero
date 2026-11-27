import type { Metadata } from "next";
import styles from "../Admin.module.css";

export const metadata: Metadata = { title: "Clientes - Admin" };

export default function AdminClientesPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Clientes</h1>
      <p className={styles.subtitle}>Cartera de clientes activos.</p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          Se conectará al endpoint de administración de clientes.
        </p>
      </div>
    </div>
  );
}
