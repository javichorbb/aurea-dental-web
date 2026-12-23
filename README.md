# Aurea Clínica Dental – Sitio Web Clínico y Reserva de Citas

![Next.js](https://img.shields.io/badge/Next.js_16-0C2340?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-0369A1?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0C2340?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-0369A1?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-0C2340?style=for-the-badge&logo=lucide&logoColor=38BDF8)

## Descripción

**Aurea Clínica Dental** es un sitio web moderno diseñado para una clínica odontológica con sedes en Miraflores y San Isidro (Lima, Perú). Su objetivo es ofrecer una experiencia digital limpia, confiable y orientada a la conversión de citas, combinando una dirección artística clínica contemporánea con flujos interactivos de triaje de tratamientos y reserva de horarios sin fricción.

## Tecnologías Utilizadas

### Frontend y Arquitectura
- **Framework**: Next.js 16 (App Router con exportación estática `output: "export"` y `trailingSlash: true`)
- **Lenguaje**: TypeScript (strict mode)
- **Estilos**: Tailwind CSS 4 con sistema de diseño personalizado (*Oceanic Navy* & *Clinical Sky*)

### Animaciones e Interfaz
- **Motion (`motion/react`)**: transiciones suaves entre rutas (`template.tsx`), revelado progresivo en scroll y microinteracciones táctiles
- **Iconografía**: Lucide React
- **Accesibilidad**: soporte nativo para `prefers-reduced-motion`, navegación por teclado y contraste verificado

### Características Técnicas
- Renderizado estático optimizado para despliegue inmediato en Vercel o cualquier CDN.
- Validación y construcción de solicitudes de cita en cliente con cálculo de fecha actual en zona horaria de Lima (`America/Lima`).
- Componentes modulares y reutilizables separados por dominio (`home`, `treatments`, `contact`, `layout`, `motion`).

## Características Principales

- **Hero Editorial Dinámico**: composición asimétrica a pantalla completa con encabezado transparente que se adapta al hacer scroll.
- **Guía Rápida de Tratamientos (`TreatmentGuide`)**: asistente interactivo de 2 pasos en `/tratamientos/` que orienta al paciente hacia la especialidad adecuada y enlaza con el formulario prellenado.
- **Calendario Mensual Inteligente (`MonthCalendar`)**: detección automática de mes y año en hora de Lima, bloqueo de días pasados, domingos y feriados nacionales de Perú, y soporte para deselección.
- **Reserva y Envío por WhatsApp**: generación automática del resumen de cita listo para copiar al portapapeles o enviar directamente por WhatsApp, además de un botón flotante inteligente que se oculta en el Hero del inicio.
- **Catálogo de Especialidades y Equipo**: páginas dedicadas para Odontología general, Ortodoncia, Estética dental y Odontopediatría, junto con el directorio de especialistas y protocolos de bioseguridad.

## Rutas del Sitio Web

- **`/`**: Inicio editorial, selector de motivos de consulta, sedes, horarios y reseñas de pacientes.
- **`/tratamientos/`**: Catálogo completo, guía interactiva e índice rápido de procedimientos.
- **`/tratamientos/[slug]/`**: Detalle de cada especialidad, flujo de atención y especialista de referencia.
- **`/especialistas/`**: Equipo odontológico y credenciales clínicas.
- **`/nosotros/`**: Filosofía de atención, tecnología de diagnóstico y sedes.
- **`/contacto/`**: Formulario de reserva con calendario mensual y directorio de sedes en Lima.

## Instalación y Despliegue Local

### Requisitos Previos
- Node.js 18+
- npm

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/javichorbb/aurea-dental-web.git
   cd aurea-dental-web
   ```

2. **Instalar dependencias y ejecutar en desarrollo**
   ```bash
   npm install
   npm run dev
   ```
   Abre `http://localhost:3000` en tu navegador.

3. **Generar build de producción**
   ```bash
   npm run build
   ```
   *(Genera la exportación estática lista para producción en la carpeta `out/`).*

## Estructura del Proyecto

```text
aurea-dental-web/
├── public/
│   ├── brand/                # Logotipos SVG (versión clara y oscura)
│   └── images/               # Fotografía clínica, especialistas y sedes
├── src/
│   ├── app/
│   │   ├── contacto/         # Página de reserva de cita y sedes
│   │   ├── especialistas/    # Directorio del equipo médico
│   │   ├── nosotros/         # Filosofía, instalaciones y bioseguridad
│   │   ├── tratamientos/     # Catálogo general y detalle dinámico [slug]
│   │   ├── layout.tsx        # Layout raíz, fuentes y navegación global
│   │   ├── template.tsx      # Transiciones suaves entre páginas
│   │   └── page.tsx          # Página de inicio
│   ├── components/
│   │   ├── contact/          # AppointmentForm y MonthCalendar
│   │   ├── home/             # HeroEditorial y secciones del inicio
│   │   ├── layout/           # Header, Footer y WhatsAppButton
│   │   ├── motion/           # Primitivas de animación reutilizables
│   │   ├── treatments/       # TreatmentGuide
│   │   └── ui/               # Componentes base (Container, ButtonLink)
│   ├── data/                 # Catálogo de tratamientos, especialistas y sedes
│   └── lib/                  # Lógica de citas, horarios y configuración de motion
├── next.config.ts            # Configuración de Next.js (output: "export")
└── README.md
```
