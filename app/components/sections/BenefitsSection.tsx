// components/sections/BenefitsSection.tsx
'use client';

import React, { useRef, useEffect, useState } from "react";
import styles from "./BenefitsSection.module.css";
import { 
  FaWhatsapp, 
  FaUserFriends, 
  FaIdCard, 
  FaCreditCard, 
  FaCalculator,
  FaLaptop 
} from "react-icons/fa";

const benefitItems = [
  {
    icon: <FaWhatsapp />,
    text: "WhatsApp exclusiva con asesores para ayudarte.",
  },
  {
    icon: <FaUserFriends />,
    text: "Sin codeudores, no solicitamos referencias.",
  },
  {
    icon: <FaIdCard />,
    text: "Solo tu cédula y cuenta bancaria personal.",
  },
  {
    icon: <FaCreditCard />,
    text: "Desembolsos en minutos en bancos principales.",
  },
  {
    icon: <FaCalculator />,
    text: "Calcula las cuotas dentro del sistema.",
  },
  {
    icon: <FaLaptop />,
    text: "Realiza todo online sin lugares físicos.",
  },
];

const BenefitsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Duplicamos los items para el carrusel infinito
  const extendedItems = [...benefitItems, ...benefitItems, ...benefitItems];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const totalItems = extendedItems.length;
    const itemWidth = el.scrollWidth / totalItems;
    const midpoint = itemWidth * (totalItems / 3);

    el.scrollLeft = midpoint;

    const handleScroll = () => {
      if (!el) return;
      
      const scrollPos = el.scrollLeft;
      const itemWidth = el.scrollWidth / extendedItems.length;
      const newIndex = Math.round(scrollPos / itemWidth) % benefitItems.length;
      
      setCurrentIndex(newIndex);
      
      // Lógica para scroll infinito
      if (scrollPos <= 0) {
        el.scrollLeft = midpoint;
      } else if (scrollPos >= itemWidth * (extendedItems.length * 2 / 3)) {
        el.scrollLeft = midpoint;
      }
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [extendedItems.length]);

  const scrollByAmount = 300;

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollByAmount, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollByAmount, behavior: "smooth" });
    }
  };

  return (
    <div className={styles.benefitsSection}>
      <h2 className={styles.benefitsTitle}>
        Beneficios de tu <span>Crédito en línea</span>
      </h2>

      <div className={styles.benefitsCarousel}>
        <button className={`${styles.scrollButton} ${styles.left}`} onClick={scrollLeft}>
          ←
        </button>

        <div className={styles.benefitsGrid} ref={scrollRef}>
          {extendedItems.map((item, index) => (
            <div className={styles.benefitCard} key={index}>
              <div className={styles.iconContainer}>
                <div className={styles.icon}>
                  {item.icon}
                </div>
              </div>
              <p className={styles.benefitText}>
                <strong>{item.text.split(" ")[0]}</strong>{" "}
                {item.text.split(" ").slice(1).join(" ")}
              </p>
            </div>
          ))}
        </div>

        <button className={`${styles.scrollButton} ${styles.right}`} onClick={scrollRight}>
          →
        </button>
      </div>

      {/* Indicadores de paginación */}
      <div className={styles.pagination}>
        {benefitItems.map((_, index) => (
          <div
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.active : ""}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BenefitsSection;