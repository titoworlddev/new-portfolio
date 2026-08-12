export interface Project {
  title: string;
  text: string;
  img: string;
  coverImg: string | string[];
  links: string[];
  category: string;
  stack: string[];
  selector: string;
}

export const projectsData: Project[] = [
  {
    title: 'Trillo Budget',
    text: 'Aplicación web para gestionar presupuestos personales de forma sencilla y eficiente. Permite crear categorías, asignar gastos y obtener informes detallados sobre el uso del dinero.',
    img: '/img/trabajos/programacion/trillo-budget/social-preview.webp',
    coverImg: [
      '/img/trabajos/programacion/trillo-budget/screenshot_001.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_002.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_003.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_004.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_005.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_006.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_007.webp',
      '/img/trabajos/programacion/trillo-budget/screenshot_008.webp'
    ],
    links: ['https://trillobudget.com'],
    category: 'web',
    stack: [
      'astro',
      'html',
      'css',
      'typescript',
      'tailwind',
      'supabase',
      'vite'
    ],
    selector: 'trillo-budget'
  },
  {
    title: 'GaraGest',
    text: 'Aplicación web para la gestión integral de talleres mecánicos. Permite administrar órdenes de trabajo, clientes, vehículos, mecánicos e inventario desde un único panel. Incluye agenda, citas rápidas, control de ITVs y generación de documentos imprimibles. Desarrollada con React, TypeScript y Supabase como backend.',
    img: '/img/trabajos/programacion/garagest/screenshot_001.webp',
    coverImg: [
      '/img/trabajos/programacion/garagest/screenshot_001.webp',
      '/img/trabajos/programacion/garagest/screenshot_002.webp',
      '/img/trabajos/programacion/garagest/screenshot_003.webp',
      '/img/trabajos/programacion/garagest/screenshot_004.webp',
      '/img/trabajos/programacion/garagest/screenshot_005.webp',
      '/img/trabajos/programacion/garagest/screenshot_006.webp',
      '/img/trabajos/programacion/garagest/screenshot_007.webp',
      '/img/trabajos/programacion/garagest/screenshot_008.webp',
      '/img/trabajos/programacion/garagest/screenshot_009.webp',
      '/img/trabajos/programacion/garagest/screenshot_010.webp'
    ],
    links: [],
    category: 'web',
    stack: [
      'react',
      'typescript',
      'tailwind',
      'supabase',
      'vite',
      'html',
      'css',
      'typescript'
    ],
    selector: 'garagest'
  },
  {
    title: 'AutoReport Pro',
    text: 'Aplicación web que automatiza la creación de informes de vehículos integrando un modelo de IA que redacta el diagnóstico a partir de los datos y fotos introducidos. Reduce un proceso manual y repetitivo a unos minutos, generando reportes detallados listos para entregar en talleres y concesionarios. Desarrollada con Next.js, TypeScript y Tailwind CSS, integrando APIs de OpenAI (originalmente) y OpenRouter (actualmente) para la generación de contenido automatizado.',
    img: '/img/trabajos/programacion/autoreportpro/screenshot_001.webp',
    coverImg: [
      '/img/trabajos/programacion/autoreportpro/screenshot_001.webp',
      '/img/trabajos/programacion/autoreportpro/screenshot_002.webp',
      '/img/trabajos/programacion/autoreportpro/screenshot_003.webp',
      '/img/trabajos/programacion/autoreportpro/screenshot_004.webp'
    ],
    links: [],
    category: 'web',
    stack: [
      'nextjs',
      'typescript',
      'tailwind',
      'supabase',
      'openai-api',
      'openrouter-api',
      'vite',
      'html',
      'css',
      'typescript'
    ],
    selector: 'autoreportpro'
  },
  {
    title: 'Workout Creator',
    text: 'Aplicación web para diseñar rutinas de gimnasio personalizadas con una base de datos de más de 1300 ejercicios. La herramienta ha mejorado la productividad de los entrenadores personales, permitiéndoles gestionar a sus clientes de forma más eficiente y agilizar la entrega de rutinas. Su función de exportación a PDF facilita la portabilidad.',
    img: '/img/trabajos/programacion/workout-creator/screenshot_001.webp',
    coverImg: [
      '/img/trabajos/programacion/workout-creator/screenshot_001.webp',
      '/img/trabajos/programacion/workout-creator/screenshot_002.webp',
      '/img/trabajos/programacion/workout-creator/screenshot_003.webp',
      '/img/trabajos/programacion/workout-creator/screenshot_004.webp',
      '/img/trabajos/programacion/workout-creator/screenshot_005.webp',
      '/img/trabajos/programacion/workout-creator/screenshot_006.webp'
    ],
    links: ['https://workoutcreator-beta.netlify.app/'],
    category: 'web',
    stack: [
      'react',
      'nextjs',
      'tailwind',
      'redux',
      'html',
      'css',
      'typescript',
      'supabase',
      'openrouter-api',
      'vite'
    ],
    selector: 'workout-creator'
  },
  {
    title: 'Maru Mejuto',
    text: 'Portfolio web de la artista Maru Mejuto, que destaca por su diseño minimalista y elegante. La página permite a los visitantes explorar su obra de manera intuitiva, con una navegación fluida y una presentación visualmente atractiva. Incluye la creación de un panel de administración para que la artista pueda gestionar su contenido de manera autónoma, reflejando un enfoque centrado en la experiencia del usuario y la facilidad de uso.',
    img: '/img/trabajos/programacion/maru-mejuto/screenshot_001.webp',
    coverImg: [
      '/img/trabajos/programacion/maru-mejuto/screenshot_001.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_002.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_003.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_004.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_005.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_006.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_007.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_008.webp',
      '/img/trabajos/programacion/maru-mejuto/screenshot_009.webp'
    ],
    links: ['https://marumejuto.com/'],
    category: 'web',
    stack: [
      'react',
      'nextjs',
      'tailwind',
      'html',
      'css',
      'typescript',
      'supabase',
      'vite'
    ],
    selector: 'workout-creator'
  },
  {
    title: 'tubuenacompra.es',
    text: 'Plataforma de e-commerce especializada en guías de compra que facilita la toma de decisiones informadas. Gracias a su contenido de calidad, los usuarios reportan una mayor confianza en sus compras. Su diseño responsive y minimalista garantiza una experiencia de usuario cómoda. El proyecto evoluciona constantemente con nuevas guías.',
    img: '/img/trabajos/programacion/tubuenacompra/tubuenacompra.webp',
    coverImg: '/img/trabajos/programacion/tubuenacompra/tubuenacompra.webp',
    links: ['https://tubuenacompra.es/'],
    category: 'web',
    stack: ['vue', 'bootstrap', 'html', 'css', 'javascript'],
    selector: 'tubuenacompra'
  },
  {
    title: 'LiliMoo',
    text: 'Desarrollo y personalización de una tienda online en la plataforma Shopify, enfocada en el nicho de productos para bebés y niños. El proyecto implicó la creación de plantillas con el lenguaje Liquid, HTML, CSS y JavaScript para crear un diseño atractivo y una experiencia de compra fluida. Se optimizaron las funcionalidades del e-commerce para potenciar las ventas y facilitar la navegación del usuario, demostrando habilidades en la adaptación de soluciones comerciales líderes en el mercado.',
    img: '/img/trabajos/programacion/lilimoo/screenshot.webp',
    coverImg: '/img/trabajos/programacion/lilimoo/screenshot.webp',
    links: ['https://lilimoo.com/'],
    category: 'web',
    stack: ['html', 'css', 'javascript', 'liquid'],
    selector: 'lilimoo'
  },
  {
    title: 'Disney+ AutoSkip',
    text: 'Extensión para Chrome que optimiza la experiencia en Disney+ automatizando el salto de intros y resúmenes. Con una comunidad de más de 300 usuarios activos y una valoración de 4.3 estrellas, esta herramienta mejora las maratones de series, eliminando interrupciones y demostrando un impacto real en la usabilidad de la plataforma.',
    img: 'https://lh3.googleusercontent.com/moDkHkvbh_-yGyHncpGH8oMW2rLKhV1X9zbw_7VEE1irYQ0YThTuZrMuVmlMK3Omie589saVPOIPihgYXSUfrzAsOB8=s800-w800-h500',
    coverImg:
      'https://lh3.googleusercontent.com/moDkHkvbh_-yGyHncpGH8oMW2rLKhV1X9zbw_7VEE1irYQ0YThTuZrMuVmlMK3Omie589saVPOIPihgYXSUfrzAsOB8=s800-w800-h500',
    links: [
      'https://chromewebstore.google.com/detail/disney+-autoskip/nkhkilgfcbnblconmaldaobhhalldokb'
    ],
    category: 'web',
    stack: ['react', 'styledcomponents', 'html', 'css', 'typescript'],
    selector: 'disneyautoskip'
  },
  {
    title: 'Portfolio',
    text: 'Mi portfolio profesional, desarrollado para mostrar mis habilidades y proyectos. Originalmente construido con HTML, CSS (SASS) y JavaScript puros, ha sido migrado a React para mejorar su escalabilidad y mantenibilidad. Un proyecto que refleja mi pasión por el desarrollo y el diseño limpio.',
    img: '/img/screenshot.webp',
    coverImg: '/img/screenshot.webp',
    links: ['https://github.com/titoworlddev/new-portfolio'],
    category: 'web',
    stack: ['react', 'sass', 'html', 'css', 'typescript'],
    selector: 'titoworlddev'
  },
  {
    title: 'PixelDiet',
    text: 'Aplicacion web para la compresión de imagenes, que permite a los usuarios reducir el tamaño de sus archivos sin perder calidad. Ofrece una interfaz intuitiva y rápida, optimizando la experiencia del usuario en la gestión de imágenes para web y redes sociales.',
    img: '/img/trabajos/programacion/pixeldiet/screenshot_001.webp',
    coverImg: [
      '/img/trabajos/programacion/pixeldiet/screenshot_001.webp',
      '/img/trabajos/programacion/pixeldiet/screenshot_002.webp'
    ],
    links: [
      'https://github.com/titoworlddev/pixeldiet',
      'https://pixeldiet.vercel.app/'
    ],
    category: 'web',
    stack: ['vue', 'html', 'css', 'javascript', 'tailwind'],
    selector: 'pixeldiet'
  },
  {
    title: 'Somni',
    text: 'Aplicación móvil para la ayuda en la relajación y el sueño, ofreciendo una variedad de sonidos y música ambiental. La app permite a los usuarios personalizar su experiencia auditiva para mejorar la calidad del sueño y reducir el estrés, demostrando habilidades en el desarrollo de aplicaciones móviles con React Native y Expo.',
    img: '/img/trabajos/programacion/somni/somni.webp',
    coverImg: [
      'https://play-lh.googleusercontent.com/HoKhwWDw8mcoWcabW57ClHIlQlQ07bByW_tVt9bKNZ5egWL_kB6rvxSlq3IBKGx7d-izOzgNx38TXdfGM2Q-7g=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/eNtT1uGL2OFh91JjUgmbgh1OVO5MIIUJ70ljYga-ezesvqBhnqx2MNnT8B6Wc1ikOU8-0r29MR7WVHAzAhIU4A=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/Rq7QoknKuxxCD3d3P1wlX6VjNjAtjUGTUwoBVGlFSlyiWp1vrYDGtDFebggIhtczaOH4uqJOYQjbd3swQtYs=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/zmYkY-RyN21ETAoHIhnmzA2N37m0bjPtp1psb1FnezR7pIQvcjK4e02zNlByLTfFcXwmyBKHKgEOt8Zjnvlr_i4=w2560-h1440-rw'
    ],
    links: [
      'https://play.google.com/store/apps/details?id=com.hayaxelectronics.somni&gl=ES'
    ],
    category: 'movil',
    stack: ['react-native', 'expo', 'css', 'typescript'],
    selector: 'somni'
  },
  {
    title: 'Random X App',
    text: 'Aplicación móvil diseñada como asistente para actividades sociales. Incluye generadores aleatorios para resolver situaciones como sorteos o juegos de mesa, agilizando la organización de eventos y añadiendo un elemento de diversión. Una herramienta práctica que demuestra habilidades en el desarrollo de apps con Flutter.',
    img: '/img/trabajos/programacion/random_x/random-x.webp',
    coverImg: [
      'https://play-lh.googleusercontent.com/-FkOXcN952wM2IAXRPY9UPS1_unykbjTBS-YCUPR0u4-LrLGq61OBXsZH-BiZWFYiYQlLIvleq0oaWuttqwizw=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/UGIAI3Op3ZjJ8pEA-wavN_VLHseFSkMgBKGuYWhHXR4XS_pw1whRlALmEmd_veauLNYknihNOjAFJ3IBwRXOlg=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/WESIKKUIImehreufYAkjAw7Scb53lMwQypk74X-w2EnF_gVERV-LhEyrZra7Spqw3rosk_wxm9Fv_TiLAexW=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/jepg71BrOGaBGzBraJz8Ta15Fhrx5A5OoS5kfDfgMTBe91f4iIuwoYFgEHjTD1fc08hwsfy6MNUQSfz8DFuVmw=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/k15rNJELM8xoQvnp-R9zU6kS4IxMwRfJzuMN0VUv_K8I_r1NkdiTjNTquY_UC6jo9o8BOKPIcFicH3GjIrlFtg=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/hq-T-MN0RxprtcrAKdQxmRHNI8OCMv5xQxvIyaTAjb0Vjts2z74hfFCaq894l1kN72gaHIFvtAG5MxLqCsbTNw=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/e1moBRPE3sVofwcXEdm8-zW4PWouMUOALk6yQPuOoKl6g4rj4cKDDEVd_meNKclKrVVp56NHL0hlxUWpPcmFpg=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/hpJfxrGjK-NzSej0oJEhldFWYcDblyhRm4gGr7z0ojn7TyOC-jlcejSa49o2frmsGB5WTdiEK2z315xvuQ-N=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/H8GLXMqcUfSjUbKLgL3wU5B6NMv2KTvGlgpljxdGbw-ASQ0Wir1TMpQAYeusJd8s8FqSLQ4vMptC8X5qYWqz=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/jcfy1E4FpXz-EnkvifO46RvbXd_-TtcR349R4pQENz1_QpsSXfDkUqIpnv7ufQ9Z6rhlJtj5LckkYH9SndSfAQ=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/73SpeHb68-0DRsRpmbbOCEuKqKNiRrtCCutCotjVopLXPeyniofLztv6f0Ox3Wy7itecvuhwsnCK8vaKdExIgg=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/NHT89H3ufMymSA7q35VUP77rQLjtVsvzdWmbcm7aiGY4HjLTnUTrUjxGPqN2yBtTpBYlPfZ3W7SMQxjKffU5WJM=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/rr19RbnBep_Bx_PXejnAZ9ylxIyFS6ElZwhU0u7QoE2daaQ_uuHMZmJ6BaKA5Vm2FcA7eGDutnlONQ3V6FeVVQ=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/HvG6W3F7dEw0x4QR5OgfxEoYUHhg_NuRwuKr5-kok8QppcnB4hlY71Db6I8cF_4fybS2PSzX1n4xHWQRB17J=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/2bLGNQsdhQFTWSfhoB5mMMpUIUvR0ORcddjrlLORLx8X3JMgjtHCryyngpK1C-JEFVWuFzNjV5nzGg0v9CsG=w2560-h1440-rw'
    ],
    links: [
      'https://play.google.com/store/apps/details?id=com.hayaxelectronics.random_x_app&hl=es'
    ],
    category: 'movil',
    stack: ['dart', 'flutter'],
    selector: 'randomx'
  },
  {
    title: 'Operit App',
    text: 'Calculadora móvil con un diseño intuitivo que combina simplicidad y potencia. Ofrece un modo básico para operaciones rápidas y una calculadora científica para usuarios avanzados, adaptándose a distintas necesidades y mejorando la eficiencia en tareas académicas y profesionales. Incluye opciones de personalización y ayuda.',
    img: '/img/trabajos/programacion/operit/operit.webp',
    coverImg: [
      'https://play-lh.googleusercontent.com/DFRgruZT9pLCGN8nY0in_7Cg-KGPIU2NFFYlQkOHS6zb3LdJLwvFwN4ToyeOkOidzIGdM92Zqd2Ov3V6Y1BF4A=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/cc7f4lhLsGrCH0qnSoaZNZVrPzmMdm9PqgFjkg8aa15uJpMH6qjTxlcEX-bLmKCihWqr-tTrg3rEnDhxYkdTZm4=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/MpuaB-9fD6DtEmZMbCwtra-rB04-FovTUQHw1pezE-n5Zzpz5GZXqJ4illutLtw5a0NWXecLnG3-jI5ZN34r4g=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/7_h0AkSEk5IE4Q5onEmEjcIunIM65os4aL4SbGu_8oNHz1Cr-B0NwkW6OR0urAfnwztlCVBG8wHVXb0ZIHDwuqk=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/6l5Fv6xUmqQQprClZKAF1rd8IjY93XOnxOcvTWRQ37JlUDStXzfKE8BZgz-l_IByqPizAgt4CquGFlBe105KEA=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/ryXepcIKUrR4tw4e-pWOQnry9iUNrRAq7LtrpmD92jCxb46Dce6WOYq9NmJFgL11ms7c2ye7_PCWrbI2cGAtxQ=w2560-h1440-rw'
    ],
    links: [
      'https://play.google.com/store/apps/details?id=com.hayaxelectronics.operit&gl=ES'
    ],
    category: 'movil',
    stack: ['dart', 'flutter'],
    selector: 'operit'
  },
  {
    title: 'TallyTouch',
    text: 'Calculadora móvil con un diseño intuitivo que combina simplicidad y potencia. Ofrece un modo básico para operaciones rápidas y una calculadora científica para usuarios avanzados, adaptándose a distintas necesidades y mejorando la eficiencia en tareas académicas y profesionales. Incluye opciones de personalización y ayuda.',
    img: 'https://play-lh.googleusercontent.com/a1E6DNCcKdvrFSPvXWpU_VLTM7r8-9kzXOGBP54Ub01raDOFGqnvympysu1rIjdkQTkrtyCNFP0UYBOs89ZjjQ=w416-h235-rw',
    coverImg: [
      'https://play-lh.googleusercontent.com/N10Tb7Oom6czAY-57N1cxD_vBxJPNysFBwArEzz8PyEOlOhQYdkMOGeabkdl-9GhNQr_7u1wYbRweOBk2bZyVw=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/Qh21prw9kEwxCU2pY87O1OT_eaMsiRCk9D7ztQmLoydQygedstWDpOuL8_7B1LvyWXx8p0XscyG8j7SCvSK1=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/FISX_xu7lo9PkvK_o8g49E4ro3vDD4LaxfC27O4GO4i0X5SpRYlILi-OLTWSYF9ZscFF6GQ7XlAHNjbBwgbmcyU=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/3aFQZjTrSBnaMdwfDgwGSVmlqPlEu--MAsuoYY7MPetcXnWBramKPuQ7gPy5L95QaHqSSk6IaqDTEj4Uha11HQ=w2560-h1440-rw',
      'https://play-lh.googleusercontent.com/xF3-93rEef-L4LNV_2NpXVxin80qCsD--_r5zfggiHgqFf5Du_T0XO0rt9R09XTGYTQIeL6oN5MTfXu98lAF=w2560-h1440-rw'
    ],
    links: [
      'https://play.google.com/store/apps/details?id=com.hayaxelectronics.tallytouch&gl=ES'
    ],
    category: 'movil',
    stack: ['dart', 'flutter'],
    selector: 'tallytouch'
  },
  {
    title: 'MediaQuery Sizer',
    text: 'Paquete de Dart publicado en pub.dev que simplifica el desarrollo de interfaces responsive en Flutter. Con más de 740 descargas totales y un crecimiento de 270 semanales, esta herramienta reduce el código repetitivo y ha sido adoptada por la comunidad para agilizar la creación de layouts adaptables.',
    img: 'https://github.com/titoworlddev/mediaquery_sizer/blob/master/screenshot-full.jpg?raw=true',
    coverImg:
      'https://github.com/titoworlddev/mediaquery_sizer/blob/master/screenshot-full.jpg?raw=true',
    links: ['https://github.com/titoworlddev/mediaquery_sizer'],
    category: 'movil',
    stack: ['dart'],
    selector: 'mediaquerysizer'
  },
  {
    title: 'QR Code Creator',
    text: 'Generador de códigos QR desarrollado con React que demuestra el dominio de conceptos clave como componentes, gestión de estado (useState, useContext) y llamadas a APIs. Una herramienta funcional que permite a los usuarios crear códigos QR de forma rápida y sencilla para cualquier propósito, desde marketing hasta uso personal.',
    img: 'https://raw.githubusercontent.com/titoworlddev/qr-code-creator/main/image-9.png',
    coverImg:
      'https://raw.githubusercontent.com/titoworlddev/qr-code-creator/main/image-9.png',
    links: [
      'https://github.com/titoworlddev/qr-code-creator',
      'https://qrcodecreator-titoworlddev.netlify.app/'
    ],
    category: 'web',
    stack: ['react', 'html', 'css', 'javascript'],
    selector: 'qrcodecreator'
  },
  {
    title: 'Password Generator',
    text: 'Aplicación con Vue.js para la generación de contraseñas seguras y personalizables. Su función para crear claves a partir de frases mnemotécnicas ofrece un balance entre seguridad y facilidad de memorización, resolviendo una necesidad común de los usuarios. Un proyecto enfocado en la seguridad y la usabilidad.',
    img: 'https://github.com/titoworlddev/password-generator/blob/master/screenshot.png?raw=true',
    coverImg:
      'https://github.com/titoworlddev/password-generator/blob/master/screenshot.png?raw=true',
    links: [
      'https://github.com/titoworlddev/password-generator',
      'https://autopassgen.netlify.app/'
    ],
    category: 'web',
    stack: ['vue', 'html', 'css', 'javascript'],
    selector: 'passwordgenerator'
  },
  {
    title: 'Giffy from midudev',
    text: 'Proyecto realizado durante un curso intensivo de React para consolidar conocimientos avanzados. Se aplicaron conceptos como Custom Hooks, Context API, Lazy Loading, testing con Jest y optimización de rendimiento con React.memo. Un excelente ejemplo de mi compromiso con el aprendizaje continuo y las mejores prácticas.',
    img: 'https://github.com/titoworlddev/curso-react-midudev-giffy/raw/master/screenshot.jpg',
    coverImg:
      'https://github.com/titoworlddev/curso-react-midudev-giffy/raw/master/screenshot.jpg',
    links: [
      'https://github.com/titoworlddev/curso-react-midudev-giffy',
      'https://giffytitoworlddev.netlify.app/'
    ],
    category: 'web',
    stack: [
      'react',
      'reactcontext',
      'reactrouter',
      'testinglibrary',
      'jest',
      'html',
      'css',
      'javascript'
    ],
    selector: 'giffy'
  },
  {
    title: 'FilMe',
    text: 'Aplicación móvil con Flutter que consume la API de The Movie DB. El proyecto destaca por su interfaz de usuario atractiva, con carruseles de imágenes, animaciones (Hero Animation) y un motor de búsqueda funcional, ofreciendo a los usuarios una experiencia fluida para descubrir y explorar películas.',
    img: 'https://github.com/titoworlddev/filmme/blob/master/screenshot-full.jpg?raw=true',
    coverImg:
      'https://github.com/titoworlddev/filmme/blob/master/screenshot-full.jpg?raw=true',
    links: ['https://github.com/titoworlddev/filmme'],
    category: 'movil',
    stack: ['dart', 'flutter'],
    selector: 'filmme'
  }
];
