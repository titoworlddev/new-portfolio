export const personalData = {
  name: 'Cristian Arias Mejuto',
  title: 'Desarrollador FullStack',
  email: 'cariasmejuto@gmail.com',
  phone: '+34 722432107',

  socials: [
    {
      name: 'Portfolio',
      profileName: 'titoworld.dev',
      url: 'https://titoworld.dev'
    },
    {
      name: 'GitHub',
      profileName: 'titoworlddev',
      url: 'https://github.com/titoworlddev'
    },
    {
      name: 'LinkedIn',
      profileName: 'cristian-arias-mejuto',
      url: 'https://www.linkedin.com/in/cristian-arias-mejuto/'
    }
  ],

  // Descripción para el hero de la web
  heroDescription:
    'Empecé arreglando coches y acabé programando las herramientas que el taller necesitaba. +5 años desarrollando aplicaciones web y móviles con React, TypeScript y Flutter, e integrando IA tanto en mi flujo de trabajo como dentro del producto.',

  // Resumen profesional para el CV y sección "Sobre mí"
  summary:
    'Soy desarrollador FullStack autodidacta. Vengo de la automoción: era mecánico, y empecé a programar porque veía a diario procesos que se podían resolver mejor con software. De ahí salieron mis proyectos más sólidos, como un sistema de gestión integral de taller y una herramienta que automatiza los informes de reparación con IA. \n\nTrabajo sobre todo con React, TypeScript y Next.js en web, y con Flutter en móvil, apoyándome en Supabase y Node.js en el backend. Me interesa el detalle: que la interfaz se entienda sola y que el código siga siendo legible dentro de seis meses. \n\nUso herramientas de desarrollo asistido por IA (Claude Code, Codex, OpenCode, Cursor...) de forma habitual, pero guiándolas con especificaciones claras y revisando lo que producen. \nTambién integro modelos de IA dentro de las aplicaciones cuando aportan algo real al usuario, no por añadir la etiqueta. \n\nSigo aprendiendo por mi cuenta desde 2020 y no tengo intención de parar.',

  // Educación
  education: [
    {
      title: 'Desarrollo de aplicaciones web y móvil',
      institution: 'Autodidacta',
      period: '2020 - Presente',
      description: [
        'Aprendizaje autónomo de lenguajes de programación y creación de proyectos personales.',
        'Especialización en frameworks frontend y herramientas como React, Vue.js, Astro, Bootstrap, Tailwind, Flutter y Git.'
      ]
    },
    {
      title: 'Grado Superior Automoción',
      institution: 'IES José Vilaplana - Vinaroz',
      period: '2019',
      description: [
        'Aprendizaje de diagnóstico y reparación de vehículos, gestión y manejo como jefe de taller.',
        'Desarrollo de habilidades en resolución de problemas, trabajo en equipo y perfeccionismo.'
      ]
    }
  ],

  // Configuración para el CV
  cvConfig: {
    maxProjects: 4, // Número máximo de proyectos a incluir en el CV
    projectCategories: ['web', 'movil'], // Categorías de proyectos a incluir
    includeAllSkills: true, // Si incluir todas las categorías de habilidades
    includeEducation: true,
    includeCertifications: true
  }
};
