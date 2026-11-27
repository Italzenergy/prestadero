import type { Metadata } from "next";
import Link from "next/link";
import styles from "./Faq.module.css";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes",
  description:
    "Resuelve tus dudas sobre los créditos de Prestadero: montos, plazos, documentos, tiempos de desembolso y requisitos.",
};

const faqs = [
  {
    question: "¿Qué es Prestadero?",
    answer:
      "Prestadero es una fintech que democratiza el acceso al crédito en Colombia. Te permite comprar en tus marcas favoritas y pagar hasta en 24 cuotas, sin codeudores y sin salir de casa.",
  },
  {
    question: "¿Cuánto dinero puedo pedir?",
    answer:
      "Puedes solicitar desde $1.000.000 hasta $10.000.000. Usa el simulador en la página de solicitud para ver cómo cambia tu cuota según el monto y el plazo.",
  },
  {
    question: "¿Cuántas cuotas puedo pagar?",
    answer:
      "Puedes elegir entre 1, 3, 6, 12 o 36 cuotas mensuales, según tu perfil y el monto solicitado.",
  },
  {
    question: "¿Necesito codeudores o referencias?",
    answer:
      "No. En Prestadero no solicitamos codeudores ni referencias laborales/familiares. Tu evaluación se basa en tu información financiera.",
  },
  {
    question: "¿Qué documentos necesito?",
    answer:
      "Solo tu cédula y una cuenta bancaria personal a tu nombre. Todo el proceso se realiza online, sin visitas a oficina.",
  },
  {
    question: "¿En cuánto tiempo recibo el dinero?",
    answer:
      "Cuando tu crédito es aprobado, el desembolso se realiza en minutos a los bancos principales.",
  },
  {
    question: "¿Cómo hago una solicitud?",
    answer:
      "Completa el formulario de solicitud con tus datos, elige el monto y el plazo en el simulador, y envíala. Recibirás la respuesta con el número de tu solicitud.",
  },
  {
    question: "¿Es seguro pedir un crédito en línea?",
    answer:
      "Sí. Prestadero es una entidad financiera que cumple la normativa colombiana y trabaja con el sistema de información crediticia. Todos los datos se manejan de forma cifrada.",
  },
];

export default function PreguntasFrecuentesPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Preguntas Frecuentes</h1>
      <p className={styles.subtitle}>
        Resolvemos las dudas más comunes sobre nuestros créditos en línea.
      </p>

      <div className={styles.list}>
        {faqs.map((faq) => (
          <div key={faq.question} className={styles.item}>
            <h2 className={styles.question}>{faq.question}</h2>
            <p className={styles.answer}>{faq.answer}</p>
          </div>
        ))}
      </div>

      <Link href="/solicita-credito" className={styles.cta}>
        Solicitar mi crédito
      </Link>
    </div>
  );
}
