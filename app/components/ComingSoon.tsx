import Link from "next/link";
import styles from "./ComingSoon.module.css";

/**
 * Pagina provisoria para las secciones que aun no tienen contenido.
 * Evita los 404 que generaban los enlaces del footer.
 */
export default function ComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.badge}>Próximamente</span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <Link href="/solicita-credito" className={styles.primary}>
          Solicitar crédito
        </Link>
        <Link href="/" className={styles.secondary}>
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
