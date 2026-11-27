// components/Footer.tsx
'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import logo from "@/public/logo.jpg"; // Ajusta esta ruta

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={styles.footerBrand}>
          <Image 
            src={logo} 
            alt="Company Logo" 
            className={styles.footerLogo}
            width={180}
            height={60}
            priority
          />
          <p className={styles.footerDescription}>
            Recuerda que somos Prestadero: <br />
            Porque pedir un préstamo no tiene que ser difícil.
          </p>
        </div>
      </div>

      <div className={styles.footerMiddle}>
        <div className={styles.footerColumn}>
          <h3 className={styles.footerColumnTitle}>Soluciones</h3>
          <ul className={styles.footerLinks}>
            <li className={styles.footerSubheading}>Analítica:</li>
            <li><Link href="/analitica/intereses">Intereses</Link></li>
            <li><Link href="/analitica/creditos">Créditos</Link></li>
            <li><Link href="/analitica/historias">Historias de vida</Link></li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerColumnTitle}>Soporte</h3>
          <ul className={styles.footerLinks}>
            <li><Link href="/preguntas-frecuentes">Preguntas Frecuentes</Link></li>
            <li><Link href="/documentacion">Documentación</Link></li>
            <li><Link href="/ayuda">Ayuda al usuario</Link></li>
            <li><Link href="/mi-credito">Mi crédito</Link></li>
            <li><Link href="/login">Iniciar sesión</Link></li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerColumnTitle}>Nosotros</h3>
          <ul className={styles.footerLinks}>
            <li><Link href="/acerca-de">Acerca de nosotros</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/trabaja-con-nosotros">Trabaja con nosotros</Link></li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerColumnTitle}>Legal</h3>
          <ul className={styles.footerLinks}>
            <li><Link href="/politica-privacidad">Política de Privacidad</Link></li>
           <li><Link href="/terminos">Términos y Condiciones</Link></li>
            <li><Link href="/condiciones">Condiciones del Servicio</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.footerCopyright}>
          © {new Date().getFullYear()} Prestadero. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;