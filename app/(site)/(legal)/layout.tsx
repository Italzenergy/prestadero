// app/legal/layout.tsx
import React from "react";
import Link from "next/link";
import { FaBalanceScale, FaShieldAlt, FaFileContract } from "react-icons/fa";
import styles from "./LegalLayout.module.css";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <FaBalanceScale className={styles.sidebarIcon} />
          <h2 className={styles.sidebarTitle}>Documentos Legales</h2>
        </div>
        
        <nav className={styles.sidebarNav}>
          <Link href="/terminos" className={styles.navItem}>
            <FaFileContract />
            <span>Términos y Condiciones</span>
          </Link>
          
          <Link href="/condiciones" className={styles.navItem}>
            <FaFileContract />
            <span>Condiciones del Servicio</span>
          </Link>
          
          <Link href="/politica-privacidad" className={styles.navItem}>
            <FaShieldAlt />
            <span>Política de Privacidad</span>
          </Link>
        </nav>
      </aside>
      
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}