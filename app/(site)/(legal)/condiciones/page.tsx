// app/condiciones/page.tsx
import React from "react";
import Link from "next/link";
import styles from "./Condiciones.module.css";
import { FaCreditCard, FaCalendarAlt, FaMoneyBillWave, FaExclamationCircle, FaCheck, FaFileInvoiceDollar } from "react-icons/fa";

export const metadata = {
  title: "Condiciones del Servicio",
  description: "Condiciones específicas de los servicios crediticios de Prestadero",
};

export default function CondicionesPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <FaCreditCard className={styles.headerIcon} />
        <h1 className={styles.title}>Condiciones del Servicio</h1>
        <p className={styles.subtitle}>Información detallada sobre nuestros servicios crediticios</p>
      </div>

      <div className={styles.content}>
        <div className={styles.importantNotice}>
          <FaExclamationCircle className={styles.noticeIcon} />
          <p className={styles.noticeText}>
            <strong>Importante:</strong> Antes de solicitar un crédito, lea detenidamente estas condiciones. 
            Al utilizar nuestros servicios, acepta cumplir con todas las condiciones establecidas.
          </p>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaMoneyBillWave className={styles.sectionIcon} />
            1. Características del Crédito
          </h2>
          
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Monto Mínimo</h3>
              <p className={styles.featureValue}>$100.000 COP</p>
            </div>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Monto Máximo</h3>
              <p className={styles.featureValue}>$10.000.000 COP</p>
            </div>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Plazo Mínimo</h3>
              <p className={styles.featureValue}>3 meses</p>
            </div>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Plazo Máximo</h3>
              <p className={styles.featureValue}>36 meses</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaCalendarAlt className={styles.sectionIcon} />
            2. Tasas de Interés y Comisiones
          </h2>
          
          <div className={styles.ratesTable}>
            <div className={styles.tableHeader}>
              <div>Concepto</div>
              <div>Valor</div>
              <div>Observaciones</div>
            </div>
            
            <div className={styles.tableRow}>
              <div>Tasa de Interés E.A.</div>
              <div>16% - 32%</div>
              <div>Varía según perfil crediticio</div>
            </div>
            
            <div className={styles.tableRow}>
              <div>Tasa de Interés M.V.</div>
              <div>1.25% - 2.35%</div>
              <div>Mensual vencido</div>
            </div>
            
            <div className={styles.tableRow}>
              <div>Comisión de Estudio</div>
              <div>$0 COP</div>
              <div>Sin costo de evaluación</div>
            </div>
            
            <div className={styles.tableRow}>
              <div>Comisión de Desembolso</div>
              <div>0.5%</div>
              <div>Sobre el monto aprobado</div>
            </div>
            
            <div className={styles.tableRow}>
              <div>Mora</div>
              <div>2% diario</div>
              <div>Sobre el capital en mora</div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaCheck className={styles.sectionIcon} />
            3. Requisitos de Aprobación
          </h2>
          
          <div className={styles.requirements}>
            <div className={styles.requirementCard}>
              <div className={styles.requirementNumber}>1</div>
              <div className={styles.requirementContent}>
                <h3>Edad y Residencia</h3>
                <p>Ser mayor de 18 años y residente en Colombia</p>
              </div>
            </div>
            
            <div className={styles.requirementCard}>
              <div className={styles.requirementNumber}>2</div>
              <div className={styles.requirementContent}>
                <h3>Ingresos Estables</h3>
                <p>Comprobación de ingresos mensuales iguales o superiores a $800.000 COP</p>
              </div>
            </div>
            
            <div className={styles.requirementCard}>
              <div className={styles.requirementNumber}>3</div>
              <div className={styles.requirementContent}>
                <h3>Historial Crediticio</h3>
                <p>Sin reportes negativos en centrales de riesgo (varía según producto)</p>
              </div>
            </div>
            
            <div className={styles.requirementCard}>
              <div className={styles.requirementNumber}>4</div>
              <div className={styles.requirementContent}>
                <h3>Documentación</h3>
                <p>Cédula vigente y cuenta bancaria activa a su nombre</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FaFileInvoiceDollar className={styles.sectionIcon} />
            4. Proceso de Desembolso y Pago
          </h2>
          
          <div className={styles.processTimeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Solicitud en Línea</h3>
                <p>Completa el formulario en 5-10 minutos</p>
                <span className={styles.timelineTime}>Tiempo: 10 min</span>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Evaluación</h3>
                <p>Análisis automatizado de tu perfil crediticio</p>
                <span className={styles.timelineTime}>Tiempo: 15 min</span>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Aprobación</h3>
                <p>Respuesta inmediata sobre la aprobación</p>
                <span className={styles.timelineTime}>Tiempo: Instantáneo</span>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Desembolso</h3>
                <p>Transferencia a tu cuenta bancaria</p>
                <span className={styles.timelineTime}>Tiempo: 2-24 horas</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.warningSection}>
          <FaExclamationCircle className={styles.warningIcon} />
          <h3 className={styles.warningTitle}>Advertencias Importantes</h3>
          <ul className={styles.warningList}>
            <li>El incumplimiento de pagos afecta su historial crediticio</li>
            <li>Los intereses de mora se acumulan diariamente</li>
            <li>Verifique su capacidad de pago antes de solicitar</li>
            <li>Conserve copia de todos los documentos y contratos</li>
            <li>Ante dudas, consulte con nuestros asesores</li>
          </ul>
        </section>

        <div className={styles.contactSection}>
          <h3 className={styles.contactTitle}>¿Necesita más información?</h3>
          <p className={styles.contactText}>
            Nuestros asesores están disponibles para resolver sus dudas sobre condiciones y tarifas.
          </p>
          <div className={styles.contactButtons}>
            <Link href="/contacto" className={styles.contactButton}>
              Contáctenos
            </Link>
            <a href="tel:+573001234567" className={styles.contactButtonPhone}>
              Llamar ahora
            </a>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/politica-privacidad" className={styles.navLink}>
            ← Política de Privacidad
          </Link>
          <Link href="/terminos" className={styles.navLink}>
            Términos y Condiciones →
          </Link>
        </div>
      </div>
    </div>
  );
}