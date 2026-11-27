import type { Metadata } from "next";
import styles from "../Admin.module.css";

export const metadata: Metadata = { title: "Usuarios - Admin" };

export default function AdminUsuariosPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Usuarios</h1>
      <p className={styles.subtitle}>Gestión de usuarios de la plataforma.</p>
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Sección en construcción</p>
        <p className={styles.emptyText}>
          Se conectará al endpoint de administración de usuarios.
        </p>
      </div>
    </div>
  );
}
