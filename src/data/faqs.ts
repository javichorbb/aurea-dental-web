export type FaqItem = {
  question: string;
  answer: string;
};

export const homeFaqs: FaqItem[] = [
  {
    question: "¿La primera evaluación y diagnóstico tiene costo?",
    answer:
      "Tu primera evaluación clínica es gratuita: revisamos el estado de tus dientes y encías, escuchamos si tienes alguna molestia y te entregamos un plan claro con presupuesto antes de iniciar cualquier procedimiento.",
  },
  {
    question: "¿Atienden curaciones, dolor de muela, endodoncias y extracciones?",
    answer:
      "Sí. Resolvemos curaciones estéticas con resina, endodoncias (tratamiento de conducto), extracciones simples y de muelas del juicio, además de limpieza ultrasónica y blanqueamiento.",
  },
  {
    question: "¿Suele doler la limpieza o una curación?",
    answer:
      "Aplicamos anestesia tópica antes de cualquier procedimiento que lo necesite y trabajamos con técnicas suaves y pausadas para evitar molestias incluso si tienes sensibilidad.",
  },
  {
    question: "¿En qué horarios atienden y dónde quedan sus sedes?",
    answer:
      "Atendemos en Miraflores (Av. José Larco 1045, Of. 402) y San Isidro (Av. Los Conquistadores 680, Piso 2), de lunes a viernes de 9:00 a 20:00 y sábados de 9:00 a 14:00.",
  },
];
