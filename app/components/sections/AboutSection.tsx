// components/sections/AboutSection.tsx
'use client';

import React from "react";
import Image from "next/image";
import styles from "./AboutSection.module.css";
// Ajusta esta importación según donde tengas tu imagen
import cuotasImage from "@/public/placeholder.jpg";

const AboutSection: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.aboutSection}>
      <div className={styles.aboutContainer}>
        <div className={styles.aboutContent}>
          <h2 className={styles.aboutTitle}>Cuotas que se adaptan a ti.</h2>
          <p className={styles.aboutSubtitle}>
            Compra en tus marcas favoritas y paga hasta en 24 cuotas.*<br />
            ¡Solo necesitas tu Celular!
          </p>
          <p className={styles.aboutNote}>*Sujeto a criterios de elegibilidad.</p>
          
          <div className={styles.aboutButtons}>
            <button 
              className={styles.aboutButton}
              onClick={() => scrollToSection("PideTuCredito")}
            >
              Dónde comprar
            </button>
            <button 
              className={`${styles.aboutButton} ${styles.primary}`}
              onClick={() => scrollToSection("PideTuCredito")}
            >
              Solicita tu cupo
            </button>
          </div>
        </div>
        
        <div className={styles.aboutImage}>
          <Image 
            src={cuotasImage} 
            alt="Cuotas adaptadas" 
            width={500}
            height={300}
            className={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;