// components/sections/HeroSection.tsx
'use client';

import React from "react";
import styles from "./HeroSection.module.css";

const HeroSection: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>¡Bienvenido a Prestadero!</h1>
        <p className={styles.description}>Somos pioneros en préstamos rápidos y fáciles para todos.</p>
        <button 
          className={styles.btnConocenos}
          onClick={() => scrollToSection("SobreNosotros")}
        >
          Conócenos más
        </button>
      </div>
    </div>
  );
};

export default HeroSection;