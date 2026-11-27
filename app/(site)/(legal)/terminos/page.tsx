// app/terminos/page.tsx
import React from "react";
import Link from "next/link";
import styles from "./Terminos.module.css";
import { FaFileContract, FaShieldAlt, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";

export const metadata = {
  title: "Términos y Condiciones",
  description: "Términos y condiciones de uso de los servicios de Prestadero",
};

export default function TerminosPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <FaFileContract className={styles.headerIcon} />
        <h1 className={styles.title}>Términos y Condiciones de Uso</h1>
        <p className={styles.subtitle}>Última actualización: {new Date().toLocaleDateString('es-CO')}</p>
      </div>

      <div className={styles.content}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaShieldAlt className={styles.sectionIcon} />
            1. Aceptación de los Términos
          </h2>
          <p className={styles.text}>
            Al acceder y utilizar los servicios de Prestadero, usted acepta cumplir con estos términos y condiciones. 
            Si no está de acuerdo con alguna parte de estos términos, debe dejar de utilizar nuestros servicios 
            inmediatamente.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaExclamationTriangle className={styles.sectionIcon} />
            2. Elegibilidad
          </h2>
          <p className={styles.text}>
            Para utilizar nuestros servicios, debe:
          </p>
          <ul className={styles.list}>
            <li>Ser mayor de 18 años</li>
            <li>Tener residencia en Colombia</li>
            <li>Contar con una identificación válida</li>
            <li>Disponer de una cuenta bancaria activa</li>
            <li>No estar reportado en centrales de riesgo (salvo que se especifique lo contrario)</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaCheckCircle className={styles.sectionIcon} />
            3. Uso del Servicio
          </h2>
          <p className={styles.text}>
            Usted se compromete a:
          </p>
          <ul className={styles.list}>
            <li>Proporcionar información veraz y completa</li>
            <li>Utilizar el servicio únicamente para fines lícitos</li>
            <li>No realizar actividades fraudulentas</li>
            <li>Cumplir con los plazos de pago establecidos</li>
            <li>Mantener la confidencialidad de sus credenciales de acceso</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaShieldAlt className={styles.sectionIcon} />
            4. Responsabilidades del Usuario
          </h2>
          <p className={styles.text}>
            Es su responsabilidad:
          </p>
          <ul className={styles.list}>
            <li>Verificar la exactitud de la información proporcionada</li>
            <li>Leer y comprender los términos del crédito antes de aceptarlo</li>
            <li>Realizar los pagos en las fechas establecidas</li>
            <li>Notificar cualquier cambio en su información personal</li>
            <li>Reportar actividades sospechosas en su cuenta</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaExclamationTriangle className={styles.sectionIcon} />
            5. Limitación de Responsabilidad
          </h2>
          <p className={styles.text}>
            Prestadero no será responsable por:
          </p>
          <ul className={styles.list}>
            <li>Daños indirectos, incidentales o consecuentes</li>
            <li>Pérdidas derivadas del uso o imposibilidad de uso del servicio</li>
            <li>Errores u omisiones en la información proporcionada</li>
            <li>Interrupciones del servicio por causas ajenas a nuestro control</li>
            <li>Actos fraudulentos realizados por terceros</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaCheckCircle className={styles.sectionIcon} />
            6. Modificaciones
          </h2>
          <p className={styles.text}>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. 
            Las modificaciones serán efectivas una vez publicadas en nuestro sitio web. 
            Es su responsabilidad revisar periódicamente estos términos.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaShieldAlt className={styles.sectionIcon} />
            7. Ley Aplicable
          </h2>
          <p className={styles.text}>
            Estos términos se rigen por las leyes de la República de Colombia. 
            Cualquier disputa será resuelta en los tribunales competentes de Bogotá, D.C.
          </p>
        </section>

        <div className={styles.contactSection}>
          <h3 className={styles.contactTitle}>¿Tiene preguntas sobre estos términos?</h3>
          <p className={styles.contactText}>
            Contáctenos a través de <Link href="/contacto">nuestro formulario de contacto</Link> o 
            escriba a <a href="mailto:legal@prestadero.com">legal@prestadero.com</a>
          </p>
        </div>

        <div className={styles.navigation}>
          <Link href="/politica-privacidad" className={styles.navLink}>
            ← Política de Privacidad
          </Link>
          <Link href="/condiciones" className={styles.navLink}>
            Condiciones del Servicio →
          </Link>
        </div>
      </div>
    </div>
  );
}