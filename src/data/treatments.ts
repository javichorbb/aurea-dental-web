export type TreatmentFaq = {
  question: string;
  answer: string;
};

export type TreatmentProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type Treatment = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  firstVisit: string;
  image: string;
  imageAlt: string;
  procedures: string[];
  includes: string[];
  processSteps: TreatmentProcessStep[];
  specialistSlug: string;
  faqs: TreatmentFaq[];
};

export const treatments: Treatment[] = [
  {
    slug: "odontologia-general",
    title: "Odontología general",
    summary:
      "Curaciones estéticas con resina, endodoncias, extracciones seguras, limpieza ultrasónica y revisiones preventivas.",
    description:
      "Resolvemos desde controles preventivos y sarro acumulado hasta dolor dental agudo, caries profundas y muelas del juicio. Explicamos qué sucede y cuál es el presupuesto exacto antes de iniciar cualquier procedimiento.",
    firstVisit: "Evaluación y diagnóstico inicial: 45 min.",
    image: "/images/tratamiento-odontologia-general.webp",
    imageAlt:
      "Instrumental dental de acero inoxidable preparado en consultorio luminoso de Aurea Clínica Dental",
    procedures: [
      "Curaciones estéticas con resina",
      "Endodoncia (tratamiento de conducto)",
      "Extracciones simples y muelas del juicio",
      "Destartraje y limpieza ultrasónica",
    ],
    includes: [
      "Evaluación clínica completa de dientes, encías y zonas con molestia",
      "Diagnóstico claro de caries, desgaste o infecciones sin lenguaje confuso",
      "Plan de atención por etapas con presupuesto transparente antes de empezar",
      "Recomendaciones concretas para aliviar sensibilidad y prevenir recaídas",
    ],
    processSteps: [
      {
        step: "01",
        title: "Diagnóstico y prioridades",
        description:
          "Identificamos el origen de cualquier molestia o caries y te explicamos qué conviene resolver primero.",
      },
      {
        step: "02",
        title: "Atención en una o más sesiones",
        description:
          "Realizamos la curación, endodoncia, extracción o limpieza con anestesia tópica previa y técnicas cuidadosas.",
      },
      {
        step: "03",
        title: "Control y prevención",
        description:
          "Verificamos tu recuperación y programamos limpiezas semestrales para evitar recaídas.",
      },
    ],
    specialistSlug: "camila-navarro",
    faqs: [
      {
        question: "¿Realizan curaciones, endodoncias y extracciones en la clínica?",
        answer:
          "Sí. Atendemos curaciones con resina del tono exacto del diente, endodoncias para salvar piezas con dolor o caries profunda y extracciones simples o de muelas del juicio con anestesia local confortable.",
      },
      {
        question: "¿La limpieza dental o una curación suele doler?",
        answer:
          "Aplicamos anestesia tópica previa cuando hace falta y trabajamos con técnicas pausadas para que el procedimiento sea cómodo incluso si tienes sensibilidad.",
      },
      {
        question: "¿Cada cuánto tiempo conviene hacerse una limpieza y revisión?",
        answer:
          "En la mayoría de pacientes recomendamos un control y destartraje cada seis meses para retirar sarro a tiempo y evitar caries profundas.",
      },
    ],
  },
  {
    slug: "ortodoncia",
    title: "Ortodoncia",
    summary:
      "Brackets estéticos, brackets metálicos de autoligado y alineadores transparentes para corregir tu mordida con comodidad.",
    description:
      "Evaluamos tanto la alineación visible de los dientes como el encaje real de la mordida para lograr resultados estables. Te mostramos con honestidad qué opción (brackets o alineadores) conviene más para tu caso y tu presupuesto.",
    firstVisit: "Evaluación de mordida y opciones: 45 min.",
    image: "/images/tratamiento-ortodoncia.webp",
    imageAlt:
      "Alineador dental transparente colocado sobre modelo dental blanco de precisión",
    procedures: [
      "Brackets metálicos y de autoligado",
      "Brackets estéticos de zafiro",
      "Alineadores transparentes removibles",
      "Retenedores y control post-ortodoncia",
    ],
    includes: [
      "Análisis de alineación dental, apiñamiento y relación de mordida",
      "Comparación transparente entre brackets metálicos, zafiro y alineadores",
      "Tiempo estimado realista y frecuencia mensual de controles",
      "Indicaciones de higiene y cuidado con retenedores al finalizar",
    ],
    processSteps: [
      {
        step: "01",
        title: "Evaluación de mordida y opciones",
        description:
          "Revisamos tu alineación y te ayudamos a elegir entre brackets metálicos, zafiro o alineadores transparentes.",
      },
      {
        step: "02",
        title: "Inicio y ajustes periódicos",
        description:
          "Instalamos el sistema elegido y realizamos controles regulares para guiar los movimientos de forma segura.",
      },
      {
        step: "03",
        title: "Retención para mantener el resultado",
        description:
          "Al completar la alineación entregamos retenedores a medida y controles de estabilidad.",
      },
    ],
    specialistSlug: "mateo-salazar",
    faqs: [
      {
        question: "¿Qué conviene más: brackets o alineadores transparentes?",
        answer:
          "Los alineadores son removibles y muy discretos para comer y cepillarse; los brackets ofrecen control continuo y suelen tener una inversión inicial más accesible. En la evaluación definimos qué funciona mejor en tu caso.",
      },
      {
        question: "¿Puedo iniciar ortodoncia si tengo curaciones o endodoncias previas?",
        answer:
          "Sí. Primero verificamos que todas las piezas y encías estén sanas, realizamos limpieza o curaciones pendientes y luego iniciamos el alineamiento.",
      },
    ],
  },
  {
    slug: "estetica-dental",
    title: "Estética dental",
    summary:
      "Blanqueamiento supervisado, carillas conservadoras y recambio de curaciones antiguas para una sonrisa limpia y natural.",
    description:
      "Mejoramos el color, la forma y el borde de tus dientes respetando siempre la salud del esmalte. Evitamos blancos artificiales y priorizamos procedimientos seguros, duraderos y con resultados naturales.",
    firstVisit: "Valoración estética y toma de color: 45 min.",
    image: "/images/tratamiento-estetica-dental.webp",
    imageAlt:
      "Especialista comparando guía de tonos cerámicos junto a una sonrisa natural en consulta",
    procedures: [
      "Blanqueamiento dental clínico y en casa",
      "Carillas de resina y porcelana",
      "Recambio de curaciones manchadas",
      "Bordeado estético y armonización",
    ],
    includes: [
      "Toma de tono con guía cerámica y evaluación previa del esmalte",
      "Control de sensibilidad antes de definir la intensidad del blanqueamiento",
      "Pruebas previas antes de realizar cambios definitivos en forma",
      "Pautas claras para conservar el color estable en el tiempo",
    ],
    processSteps: [
      {
        step: "01",
        title: "Valoración y guía de tono",
        description:
          "Revisamos la salud del esmalte y definimos juntos un tono y forma acordes a tus rasgos.",
      },
      {
        step: "02",
        title: "Aplicación conservadora",
        description:
          "Ejecutamos el blanqueamiento, carillas o recambio de resinas respetando al máximo tu estructura natural.",
      },
      {
        step: "03",
        title: "Pulido y mantenimiento",
        description:
          "Ajustamos detalles finales y te damos pautas simples para cuidar el color y brillo con el tiempo.",
      },
    ],
    specialistSlug: "camila-navarro",
    faqs: [
      {
        question: "¿El blanqueamiento dental debilita o daña los dientes?",
        answer:
          "Cuando se indica tras una limpieza y revisión previa con concentraciones supervisadas, es seguro para el esmalte y se adapta si presentas sensibilidad.",
      },
      {
        question: "¿Pueden cambiar curaciones antiguas que se ven oscuras?",
        answer:
          "Sí. Es uno de los procedimientos más frecuentes: retiramos resinas deterioradas o amalgamas antiguas y las reemplazamos por resinas estéticas del tono natural del diente.",
      },
    ],
  },
  {
    slug: "odontopediatria",
    title: "Odontopediatría",
    summary:
      "Revisiones cuidadosas, sellantes preventivos, fluorización y curaciones infantiles en un entorno tranquilo para niños.",
    description:
      "Cuidamos la sonrisa de niñas, niños y adolescentes explicando cada instrumento con calma para evitar miedos. Acompañamos a madres y padres con pautas simples de cepillado, lonchera y prevención de caries.",
    firstVisit: "Primera visita de adaptación y revisión: 40 min.",
    image: "/images/tratamiento-odontopediatria.webp",
    imageAlt:
      "Odontopediatra mostrando un modelo dental y espejo a un niño con una sonrisa tranquila",
    procedures: [
      "Revisión infantil y profilaxis suave",
      "Sellantes preventivos",
      "Aplicación tópica de flúor",
      "Curaciones en dientes de leche",
    ],
    includes: [
      "Adaptación paso a paso para que el niño se sienta en confianza",
      "Control de erupción dental, mordida y crecimiento temprano",
      "Guía práctica de cepillado y prevención de caries para padres",
      "Plan de controles periódicos acorde a la edad del paciente",
    ],
    processSteps: [
      {
        step: "01",
        title: "Adaptación tranquila",
        description:
          "Presentamos el sillón y los instrumentos en lenguaje amigable para generar confianza desde el primer encuentro.",
      },
      {
        step: "02",
        title: "Revisión y prevención",
        description:
          "Realizamos limpieza suave, aplicación de flúor, sellantes o curaciones infantiles según lo que necesite.",
      },
      {
        step: "03",
        title: "Guía para casa y seguimiento",
        description:
          "Acompañamos a madres y padres con pautas prácticas de cepillado y controles periódicos de crecimiento.",
      },
    ],
    specialistSlug: "lucia-paredes",
    faqs: [
      {
        question: "¿Desde qué edad conviene llevar a un niño al dentista?",
        answer:
          "Desde que aparece el primer diente o alrededor del primer año de vida, para acompañar su crecimiento y resolver dudas de cepillado desde el inicio.",
      },
      {
        question: "¿Los padres pueden entrar a la consulta con su hijo?",
        answer:
          "Sí, madres y padres pueden acompañar en todo momento para brindar seguridad durante toda la atención.",
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((treatment) => treatment.slug === slug);
}

export type QuickProcedure = {
  name: string;
  category: string;
  slug: string;
};

export const commonProcedures: QuickProcedure[] = [
  { name: "Curaciones estéticas con resina", category: "Restauradora", slug: "odontologia-general" },
  { name: "Endodoncia (tratamiento de conducto)", category: "Alivio de dolor", slug: "odontologia-general" },
  { name: "Extracciones y muelas del juicio", category: "Cirugía menor", slug: "odontologia-general" },
  { name: "Limpieza y destartraje ultrasónico", category: "Prevención", slug: "odontologia-general" },
  { name: "Brackets metálicos y de zafiro", category: "Ortodoncia", slug: "ortodoncia" },
  { name: "Alineadores transparentes", category: "Ortodoncia", slug: "ortodoncia" },
  { name: "Blanqueamiento supervisado", category: "Estética", slug: "estetica-dental" },
  { name: "Carillas y recambio de resinas", category: "Estética", slug: "estetica-dental" },
  { name: "Sellantes, flúor y revisión infantil", category: "Odontopediatría", slug: "odontopediatria" },
];

export type PatientGoal = {
  id: string;
  tabLabel: string;
  headline: string;
  summary: string;
  symptoms: string[];
  recommendedSlug: string;
  recommendedLabel: string;
  image: string;
  imageAlt: string;
};

export const patientGoals: PatientGoal[] = [
  {
    id: "dolor-caries",
    tabLabel: "Dolor, caries o muela del juicio",
    headline: "Trata el dolor y cuida tus piezas según tu evaluación",
    summary:
      "Si sientes sensibilidad al frío, dolor al masticar, una caries visible o te molesta la muela del juicio, evaluamos la causa y definimos el plan más adecuado en una o más sesiones con técnicas para minimizar molestias.",
    symptoms: [
      "Curaciones estéticas con resina",
      "Endodoncia (tratamiento de conducto)",
      "Extracciones simples y terceras molares",
      "Anestesia tópica previa para mayor comodidad",
    ],
    recommendedSlug: "odontologia-general",
    recommendedLabel: "Odontología general",
    image: "/images/dolor-dental.webp",
    imageAlt:
      "Instrumental dental estéril preparado en consultorio luminoso de Aurea Clínica Dental",
  },
  {
    id: "limpieza-prevencion",
    tabLabel: "Limpieza, sarro o encías",
    headline: "Elimina sarro, manchas y sangrado de encías",
    summary:
      "Una profilaxis con ultrasonido cada seis meses retira placa endurecida en zonas donde el cepillo no llega, refresca el aliento y frena caries iniciales antes de que requieran tratamientos mayores.",
    symptoms: [
      "Destartraje ultrasónico suave",
      "Profilaxis y pulido para retirar manchas",
      "Evaluación de encías y sangrado al cepillar",
      "Revisión completa incluida en la visita",
    ],
    recommendedSlug: "odontologia-general",
    recommendedLabel: "Odontología general",
    image: "/images/profilaxis-dental.webp",
    imageAlt:
      "Consultorio odontológico moderno con sillón ergonómico y luz natural",
  },
  {
    id: "sonrisa-ortodoncia",
    tabLabel: "Brackets, alineadores o estética",
    headline: "Corrige tu mordida o aclara el tono con naturalidad",
    summary:
      "Tanto si buscas alinear dientes apiñados con brackets o alineadores discretos, como si deseas aclarar varios tonos o renovar curaciones manchadas, diseñamos un plan por etapas a tu medida.",
    symptoms: [
      "Brackets metálicos, de zafiro y alineadores",
      "Blanqueamiento dental controlado",
      "Carillas conservadoras y bordeado estético",
      "Recambio de curaciones antiguas oscuras",
    ],
    recommendedSlug: "ortodoncia",
    recommendedLabel: "Ortodoncia y estética",
    image: "/images/tratamiento-ortodoncia.webp",
    imageAlt:
      "Alineador dental transparente colocado sobre modelo dental blanco",
  },
  {
    id: "ninos",
    tabLabel: "Atención para niños",
    headline: "Consultas pacientes para que tus hijos vayan sin miedo",
    summary:
      "Explicamos cada paso de forma amigable para construir hábitos sanos desde pequeños, previniendo caries con sellantes protectores y acompañando a los padres en todo momento.",
    symptoms: [
      "Primera revisión y adaptación tranquila",
      "Sellantes protectores preventivos",
      "Fluorización y profilaxis infantil",
      "Curaciones cuidadosas en dientes de leche",
    ],
    recommendedSlug: "odontopediatria",
    recommendedLabel: "Odontopediatría",
    image: "/images/tratamiento-odontopediatria.webp",
    imageAlt:
      "Odontopediatra mostrando un modelo dental a un niño en consulta",
  },
];
