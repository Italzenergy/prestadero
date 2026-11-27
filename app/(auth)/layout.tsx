import styles from "./AuthLayout.module.css";

/**
 * Layout de las pantallas de autenticacion (login y primer ingreso).
 * Sin navbar ni footer: son pantallas de pantalla completa.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={styles.wrapper}>{children}</div>;
}
