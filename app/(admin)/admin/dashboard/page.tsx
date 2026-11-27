import type { Metadata } from "next";
import styles from "../Admin.module.css";

export const metadata: Metadata = { title: "Dashboard - Admin" };

const stats = [
  { label: "Solicitudes", value: "—", hint: "Pendiente de conectar al backend" },
  { label: "Clientes activos", value: "—", hint: "Pendiente de conectar al backend" },
  { label: "Tasa de aprobación", value: "—", hint: "Pendiente de conectar al backend" },
  { label: "Desembolsos del mes", value: "—", hint: "Pendiente de conectar al backend" },
];

export default function AdminDashboardPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Dashboard</h1>
      <p className={styles.subtitle}>
        Resumen de la operación de Prestadero.
      </p>

      <div className={styles.grid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.card}>
            <p className={styles.cardLabel}>{stat.label}</p>
            <p className={styles.cardValue}>{stat.value}</p>
            <p className={styles.cardHint}>{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Panel en construcción</p>
        <p className={styles.emptyText}>
          Las métricas se conectarán al backend de administración. Por ahora la
          operación vive en el formulario de solicitud de crédito.
        </p>
      </div>
    </div>
  );
}
