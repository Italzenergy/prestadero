// components/sections/TestimonialsSection.tsx
'use client';

import React from "react";
import styles from "./TestimonialsSection.module.css";

const testimonios = [
  {
    iniciales: "RIS",
    nombre: "Ricardo Alberto Bernal",
    comentario: "Mi experiencia fue maravillosa, cuentan con un personal con excelentes valores corporativos y personales.",
    calificacion: 5
  },
  {
    iniciales: "WP",
    nombre: "Wuilber Pueblo vega",
    comentario: "Muy buena la experiencia, todo fue autogestión y el crédito llegó muy rápido.",
    calificacion: 5
  },
  {
    iniciales: "RB",
    nombre: "Robinson Bravo",
    comentario: "Me parece una entidad responsable y respetuosa a la hora de dar información, en lo personal me sacaron de un apuro.",
    calificacion: 5
  },
  {
    iniciales: "CF",
    nombre: "Gina Paola Figueroa",
    comentario: "Aún llevo realizando préstamos con ellos, ya son varios y no he tenido inconvenientes de nada, eso se debe a que pago en la fecha acordada o a veces antes.",
    calificacion: 5
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <div className={styles.testimoniosSection}>
      <div className={styles.sectionHeader}>
        <h1>¿QUÉ DICEN NUESTROS CLIENTES SOBRE NUESTROS PRÉSTAMOS EN LÍNEA?</h1>
        <p>Únete a los más de miles de colombianos que ya confían en Prestadero</p>
      </div>

      <div className={styles.testimoniosGrid}>
        {testimonios.map((testimonio, index) => (
          <div className={styles.testimonioCard} key={index}>
            <div className={styles.clienteInfo}>
              <div className={styles.clienteIniciales}>{testimonio.iniciales}</div>
              <div className={styles.clienteDetails}>
                <h3>{testimonio.nombre}</h3>
                <div className={styles.estrellas}>
                  {'★'.repeat(testimonio.calificacion)}
                </div>
              </div>
            </div>
            <p className={styles.testimonioText}>&ldquo;{testimonio.comentario}&rdquo;</p>
          </div>
        ))}
      </div>

      <div className={styles.statsContainer}>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>+10,000</div>
          <div className={styles.statLabel}>Clientes Satisfechos</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>99%</div>
          <div className={styles.statLabel}>Aprobación</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>24h</div>
          <div className={styles.statLabel}>Desembolso Récord</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;