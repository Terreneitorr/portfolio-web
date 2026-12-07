/** Contenido de la landing. Cámbialo por tus datos reales (nombre, textos, enlaces, proyectos).
 *  A futuro lo administrará el CMS (servicio "Landing"); por ahora vive aquí. */

export const profile = {
  name: "Leonardo de Jesús Martínez Martínez",
  role: "Desarrollador Web",
  tagline: "Construyo cosas para la web y documento el proceso en el camino.",
  about:
    "Estudiante de ingeniería en sistemas enfocado en desarrollo web y backend. Me gusta diseñar la API antes de programarla, probar lo que construyo y documentar lo que voy aprendiendo.",
  initials: "LM",
  /** Ruta de tu foto dentro de /public (ej. "/avatar.jpg"), o null para mostrar las iniciales. */
  avatar: "/avatar.jpg" as string | null,
  email: "233374@ids.upchiapas.edu.mx",
  links: [
    { label: "GitHub", href: "https://github.com/Terreneitorr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/leonardo-de-jesus-mart%C3%ADnez-mart%C3%ADnez-365367421/" },
  ],
} as const;

export interface Habilidad {
  nombre: string;
  nivel: number;
}

export const habilidades: Habilidad[] = [
  { nombre: "APIs REST y contratos", nivel: 85 },
  { nombre: "Python / FastAPI", nivel: 80 },
  { nombre: "Arquitectura hexagonal", nivel: 70 },
  { nombre: "React + TypeScript", nivel: 70 },
  { nombre: "Diseño en Figma", nivel: 70 },
  { nombre: "SQL / Postgres", nivel: 65 },
];

export interface Proyecto {
  titulo: string;
  descripcion: string;
  tags: string[];
  imagen: string | null;
  url: string;
}

/** Proyectos reales de Leonardo, con enlace a su repositorio. */
export const proyectos: Proyecto[] = [
  {
    titulo: "Simulador concurrente de taller mecánico",
    descripcion:
      "Simulación de un taller mecánico donde varias tareas compiten por recursos al mismo tiempo, para practicar concurrencia.",
    tags: ["Concurrencia","Simulación"],
    imagen: null,
    url: "https://github.com/Terreneitorr/simulador-concurrente-taller-mecanico",
  },
  {
    titulo: "Lab térmico",
    descripcion:
      "Proyecto de laboratorio térmico desarrollado durante la carrera.",
    tags: ["Laboratorio"],
    imagen: null,
    url: "https://github.com/Terreneitorr/lab_termico",
  },
  {
    titulo: "HomeMatch",
    descripcion:
      "Aplicación para conectar a las personas con el hogar que buscan.",
    tags: ["Aplicación web"],
    imagen: null,
    url: "https://github.com/Terreneitorr/homematch",
  },
  {
    titulo: "PetCare",
    descripcion:
      "Aplicación enfocada en el cuidado de mascotas.",
    tags: ["Aplicación web"],
    imagen: null,
    url: "https://github.com/Terreneitorr/PetCare",
  },
  {
    titulo: "GraduTech Pro",
    descripcion:
      "Proyecto de gestión académica y de egreso.",
    tags: ["Aplicación web"],
    imagen: null,
    url: "https://github.com/Terreneitorr/gradutech-pro",
  },
  {
    titulo: "TaskForge",
    descripcion:
      "Gestor de tareas en su versión mejorada.",
    tags: ["Productividad"],
    imagen: null,
    url: "https://github.com/Terreneitorr/TASKFORGEmejorado",
  },
  {
    titulo: "Portfolio y DevBlog",
    descripcion:
      "Este sitio: landing, DevBlog y feed en React + TypeScript, con un panel de administración para escribir y publicar entradas.",
    tags: ["React", "TypeScript", "Vite"],
    imagen: null,
    url: "",
  },
  {
    titulo: "API del CMS del blog",
    descripcion:
      "API REST en FastAPI con arquitectura hexagonal, sesión por cookie firmada, contrato documentado y más de 90 pruebas automáticas.",
    tags: ["FastAPI", "Postgres", "Hexagonal"],
    imagen: null,
    url: "",
  },
  {
    titulo: "Diseño API-First del CMS",
    descripcion:
      "Documento de diseño preliminar de la API antes de programarla: glosario, invariantes, modelado de datos y especificación de endpoints.",
    tags: ["API-First", "Documentación"],
    imagen: null,
    url: "",
  },
  {
    titulo: "Mockups en Figma",
    descripcion:
      "Maquetado de landing, DevBlog, entrada y feed en versión móvil (720×1600) y en pantalla ancha, de escala de grises a diseño final.",
    tags: ["Figma", "UX", "Responsive"],
    imagen: null,
    url: "",
  },
];

export interface Novedad {
  fecha: string;
  texto: string;
}

/** Notas cortas del feed (además de las entradas publicadas del blog). */
export const novedades: Novedad[] = [
  { fecha: "2026-12-05", texto: "Subí la API del CMS a GitHub y empecé el frontend en React + TypeScript." },
  { fecha: "2026-10-20", texto: "Refactoricé la API a arquitectura hexagonal sin romper ninguna prueba." },
  { fecha: "2026-10-05", texto: "Terminé el diseño preliminar API-First del servicio de administración del blog." },
  { fecha: "2026-10-01", texto: "Cerré los mockups del portfolio en Figma, versión móvil y ancha." },
  { fecha: "2026-09-10", texto: "Arranqué este DevBlog." },
];
