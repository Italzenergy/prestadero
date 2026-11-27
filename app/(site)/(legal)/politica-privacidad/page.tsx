// app/politica-privacidad/page.tsx
import React from "react";
import Link from "next/link";
import styles from "./PoliticaPrivacidad.module.css";
import { FaUserShield, FaDatabase, FaLock, FaEye, FaShareAlt, FaEnvelope } from "react-icons/fa";

export const metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad y protección de datos personales",
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <FaUserShield className={styles.headerIcon} />
        <h1 className={styles.title}>Política de Privacidad</h1>
        <p className={styles.subtitle}>Comprometidos con la protección de sus datos personales</p>
        <p className={styles.updateDate}>Última actualización: {new Date().toLocaleDateString('es-CO')}</p>
      </div>

      <div className={styles.content}>
        <section className={styles.introSection}>
          <h2 className={styles.introTitle}>Nuestro Compromiso</h2>
          <p className={styles.introText}>
            En Prestadero valoramos su privacidad y nos comprometemos a proteger sus datos personales. 
            Esta política describe cómo recopilamos, usamos, compartimos y protegemos su información.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaDatabase className={styles.sectionIcon} />
            1. Información que Recopilamos
          </h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoCardTitle}>Datos Personales</h3>
              <ul className={styles.infoList}>
                <li>Nombre completo</li>
                <li>Número de identificación</li>
                <li>Dirección de correo electrónico</li>
                <li>Número de teléfono</li>
                <li>Fecha de nacimiento</li>
              </ul>
            </div>
            
            <div className={styles.infoCard}>
              <h3 className={styles.infoCardTitle}>Datos Financieros</h3>
              <ul className={styles.infoList}>
                <li>Información bancaria</li>
                <li>Historial crediticio</li>
                <li>Ingresos y egresos</li>
                <li>Estado laboral</li>
              </ul>
            </div>
            
            <div className={styles.infoCard}>
              <h3 className={styles.infoCardTitle}>Datos Técnicos</h3>
              <ul className={styles.infoList}>
                <li>Dirección IP</li>
                <li>Tipo de dispositivo</li>
                <li>Navegador web</li>
                <li>Registros de actividad</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaEye className={styles.sectionIcon} />
            2. Finalidad del Tratamiento
          </h2>
          <p className={styles.text}>
            Utilizamos su información para:
          </p>
          <ul className={styles.purposeList}>
            <li>
              <strong>Procesar solicitudes de crédito:</strong> Evaluar su elegibilidad y gestionar el crédito
            </li>
            <li>
              <strong>Verificar identidad:</strong> Prevenir fraudes y cumplir con regulaciones
            </li>
            <li>
              <strong>Comunicación:</strong> Enviar actualizaciones, recordatorios de pago y ofertas
            </li>
            <li>
              <strong>Mejora del servicio:</strong> Analizar el uso de nuestra plataforma para optimizarla
            </li>
            <li>
              <strong>Cumplimiento legal:</strong> Cumplir con leyes y regulaciones aplicables
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaShareAlt className={styles.sectionIcon} />
            3. Compartir Información
          </h2>
          <p className={styles.text}>
            Podemos compartir su información con:
          </p>
          <div className={styles.shareGrid}>
            <div className={styles.shareCard}>
              <h4 className={styles.shareCardTitle}>Proveedores de Servicios</h4>
              <p>Empresas que nos ayudan a operar (procesamiento de pagos, alojamiento web)</p>
            </div>
            <div className={styles.shareCard}>
              <h4 className={styles.shareCardTitle}>Autoridades Regulatorias</h4>
              <p>Cuando sea requerido por ley o para prevenir actividades ilegales</p>
            </div>
            <div className={styles.shareCard}>
              <h4 className={styles.shareCardTitle}>Socio Comerciales</h4>
              <p>Para ofrecer productos o servicios que puedan ser de su interés</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaLock className={styles.sectionIcon} />
            4. Seguridad de los Datos
          </h2>
          <p className={styles.text}>
            Implementamos medidas de seguridad técnicas y organizativas para proteger su información:
          </p>
          <ul className={styles.securityList}>
            <li>Encriptación de datos en tránsito y en reposo</li>
            <li>Control de acceso estricto</li>
            <li>Monitoreo continuo de seguridad</li>
            <li>Capacitación en protección de datos para nuestro personal</li>
            <li>Copias de seguridad regulares</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaEnvelope className={styles.sectionIcon} />
            5. Sus Derechos
          </h2>
          <p className={styles.text}>
            Usted tiene derecho a:
          </p>
          <div className={styles.rightsGrid}>
            <div className={styles.rightCard}>
              <h4>Acceso</h4>
              <p>Solicitar copia de sus datos personales</p>
            </div>
            <div className={styles.rightCard}>
              <h4>Rectificación</h4>
              <p>Corregir información inexacta</p>
            </div>
            <div className={styles.rightCard}>
              <h4>Cancelación</h4>
              <p>Solicitar la eliminación de sus datos</p>
            </div>
            <div className={styles.rightCard}>
              <h4>Oposición</h4>
              <p>Oponerse al tratamiento de sus datos</p>
            </div>
            <div className={styles.rightCard}>
              <h4>Portabilidad</h4>
              <p>Recibir sus datos en formato estructurado</p>
            </div>
            <div className={styles.rightCard}>
              <h4>Revocación</h4>
              <p>Revocar el consentimiento otorgado</p>
            </div>
          </div>
        </section>

        <section className={styles.contactSection}>
          <h3 className={styles.contactTitle}>Ejercer sus Derechos</h3>
          <p className={styles.contactText}>
            Para ejercer cualquiera de estos derechos, contáctenos:
          </p>
          <div className={styles.contactMethods}>
            <div className={styles.contactMethod}>
              <FaEnvelope className={styles.contactIcon} />
              <a href="mailto:protecciondatos@prestadero.com">protecciondatos@prestadero.com</a>
            </div>
            <div className={styles.contactMethod}>
              <FaEnvelope className={styles.contactIcon} />
              <p>Carrera 15 #88-64, Bogotá, Colombia</p>
            </div>
          </div>
          <p className={styles.responseTime}>
            Nos comprometemos a responder todas las solicitudes en un plazo máximo de 15 días hábiles.
          </p>
        </section>

        <div className={styles.navigation}>
          <Link href="/terminos" className={styles.navLink}>
            ← Términos y Condiciones
          </Link>
          <Link href="/condiciones" className={styles.navLink}>
            Condiciones del Servicio →
          </Link>
        </div>
      </div>
    </div>
  );
}