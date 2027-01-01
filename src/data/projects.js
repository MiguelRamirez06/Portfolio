/**
 * Fuente única de datos del portfolio.
 * Para añadir un proyecto, agrega un objeto al final del array.
 * Los campos de texto aceptan `{ es, en }` o una cadena plana (se usa como fallback).
 * `demo: null` muestra el estado «Demo no disponible» / «Demo unavailable» y prioriza el repositorio.
 * `media` opcional: array de `{ type: 'image', src, alt }` o `{ type: 'video', src, poster, alt }`;
 * admite `width`, `height` y `fit: 'contain' | 'cover' | 'fill'; cover alinea arriba para recortar desde abajo.
 * Si no se define, se usa `image` + `imageAlt` como una sola diapositiva.
 * `client`, `location` y `period` opcionales se muestran como metadatos del proyecto.
 * `frameAspect` opcional fija la proporción del marco del carrusel.
 * `autoAdvance: true` activa el avance automático del carrusel (con botón de pausa).
 */
export const projects = [
  {
    id: 'mariscos-el-pirata',
    featured: true,
    title: {
      es: 'Sistema de pedidos para Mariscos El Pirata',
      en: 'Order system for Mariscos El Pirata',
    },
    client: {
      es: 'Mariscos El Pirata',
      en: 'Mariscos El Pirata',
    },
    location: {
      es: 'Puruándiro, Michoacán',
      en: 'Puruándiro, Michoacán, Mexico',
    },
    period: {
      es: 'Diciembre 2025 – Junio 2026',
      en: 'December 2025 – June 2026',
    },
    summary: {
      es: 'Gestión de pedidos en tiempo real para pedidos en mesa, para llevar y panel administrativo en un restaurante de Puruándiro.',
      en: 'Real-time order management for dine-in, takeout and an admin panel at a restaurant in Puruándiro.',
    },
    problem: {
      es: 'Las comandas físicas y la comunicación manual entre meseros y cocina generaban demoras y fricción durante el servicio; además, los reportes de ventas y los recibos se armaban a mano.',
      en: 'Paper tickets and manual communication between waiters and the kitchen slowed down service; sales reports and receipts were also assembled by hand.',
    },
    description: {
      es: 'Diseñé y desarrollé un sistema completo con vistas para pedidos en mesa, para llevar y administración, sincronización en vivo entre meseros y cocina, reportes con gráficos, recibos imprimibles y acceso por roles (administrador, mesero, cocina). Las imágenes se gestionan con la API de Cloudinary y el sistema se desplegó en un servidor local por requerimiento del cliente.',
      en: 'Designed and built a complete system with views for dine-in orders, takeout and administration, live sync between waiters and the kitchen, charted sales reports, printable receipts and role-based access (admin, waiter, kitchen). Images are managed through the Cloudinary API and the app was deployed on a local server per the client’s requirements.',
    },
    decisions: {
      es: [
        'Socket.IO sobre WebSockets para propagar cambios de pedido al instante entre meseros y cocina, eliminando las comandas físicas y acortando el tiempo de entrega.',
        'Control de acceso basado en roles (administrador, mesero, cocina) para que cada perfil vea y ejecute solo lo correspondiente a su operación.',
        'Panel administrativo con reportes de ventas, gráficos y generación de recibos imprimibles.',
        'Almacenamiento de imágenes con la API de Cloudinary y despliegue en servidor local por requerimientos del cliente.',
      ],
      en: [
        'Socket.IO over WebSockets to broadcast order updates instantly between waiters and the kitchen, eliminating paper tickets and shortening handoff times.',
        'Role-based access control (admin, waiter, kitchen) so each profile only sees and performs the actions relevant to its workflow.',
        'Admin panel with sales reports, charts and printable receipt generation.',
        'Image storage through the Cloudinary API and deployment on a local server per the client’s requirements.',
      ],
    },
    stack: ['Vue 3', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Cloudinary'],
    role: {
      es: 'Desarrollador Web (Proyecto Independiente)',
      en: 'Web Developer (Independent Project)',
    },
    year: '2025 – 2026',
    image: '/images/Restaurant-System/Screenshot%202026-12-27%20144349.webp',
    imageAlt: {
      es: 'Captura de la interfaz del sistema de gestión de pedidos de Mariscos El Pirata',
      en: 'Screenshot of the Mariscos El Pirata order management interface',
    },
    media: [
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144349.webp',
        alt: {
          es: 'Vista 1 del sistema de Mariscos El Pirata',
          en: 'View 1 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144553.webp',
        alt: {
          es: 'Vista 3 del sistema de Mariscos El Pirata',
          en: 'View 3 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144630.webp',
        alt: {
          es: 'Vista 4 del sistema de Mariscos El Pirata',
          en: 'View 4 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144644.webp',
        alt: {
          es: 'Vista 5 del sistema de Mariscos El Pirata',
          en: 'View 5 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144656.webp',
        alt: {
          es: 'Vista 6 del sistema de Mariscos El Pirata',
          en: 'View 6 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144703.webp',
        alt: {
          es: 'Vista 7 del sistema de Mariscos El Pirata',
          en: 'View 7 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144746.webp',
        alt: {
          es: 'Vista 8 del sistema de Mariscos El Pirata',
          en: 'View 8 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144820.webp',
        alt: {
          es: 'Vista 9 del sistema de Mariscos El Pirata',
          en: 'View 9 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144841.webp',
        alt: {
          es: 'Vista 10 del sistema de Mariscos El Pirata',
          en: 'View 10 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144918.webp',
        alt: {
          es: 'Vista 11 del sistema de Mariscos El Pirata',
          en: 'View 11 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20144944.webp',
        alt: {
          es: 'Vista 12 del sistema de Mariscos El Pirata',
          en: 'View 12 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20145008.webp',
        alt: {
          es: 'Vista 13 del sistema de Mariscos El Pirata',
          en: 'View 13 of the Mariscos El Pirata system',
        },
      },
      {
        type: 'image',
        src: '/images/Restaurant-System/Screenshot%202026-12-27%20145032.webp',
        alt: {
          es: 'Vista 14 del sistema de Mariscos El Pirata',
          en: 'View 14 of the Mariscos El Pirata system',
        },
      },
    ],
    demo: null,
    repo: null,
  },
  {
    id: 'menu-digital-realidad-aumentada',
    featured: false,
    title: {
      es: 'Menú digital con visualización 3D y realidad aumentada',
      en: 'Digital menu with 3D and augmented reality',
    },
    summary: {
      es: 'Menú interactivo para explorar platillos, filtrarlos por categoría y visualizarlos en 3D o en realidad aumentada desde el móvil.',
      en: 'An interactive menu for browsing dishes, filtering by category, and viewing them in 3D or augmented reality on mobile.',
    },
    problem: {
      es: 'Los menús tradicionales no permiten apreciar cómo luce un platillo antes de pedirlo. Esta aplicación ofrece a los clientes una forma más visual e interactiva de explorar las opciones desde su propio dispositivo.',
      en: 'Traditional menus do not let customers see what a dish looks like before ordering. This app gives diners a more visual, interactive way to explore the options on their own devices.',
    },
    description: {
      es: 'Aplicación web adaptable a móviles que amplía un sistema de gestión de restaurantes con un menú digital interactivo. Los clientes pueden buscar platillos, filtrarlos por categoría y ver modelos 3D con Google <model-viewer>. La arquitectura separa el frontend en Vue 3 del backend en Node.js y Express, que expone una API RESTful para obtener y gestionar los datos del menú.',
      en: 'A mobile-responsive web app that extends a restaurant management system with an interactive digital menu. Customers can search for dishes, filter by category, and view 3D models with Google <model-viewer>. The architecture separates a Vue 3 frontend from a Node.js and Express backend, which exposes a RESTful API to retrieve and manage menu data.',
    },
    decisions: {
      es: [
        'Google <model-viewer> para integrar la visualización interactiva de modelos 3D en el menú web.',
        'Modelos GLB con Google Scene Viewer en Android y USDZ con Apple Quick Look en iOS para ofrecer una experiencia de realidad aumentada nativa en cada plataforma.',
        'Frontend y backend independientes, comunicados mediante una API RESTful para obtener y gestionar los datos del menú.',
        'Búsqueda de platillos y filtros por categoría para facilitar la exploración del menú desde dispositivos móviles.',
        'Helmet y CORS como parte de la configuración de seguridad del backend.',
      ],
      en: [
        'Google <model-viewer> to integrate interactive 3D model viewing into the web menu.',
        'GLB models with Google Scene Viewer on Android and USDZ with Apple Quick Look on iOS for a platform-native augmented reality experience.',
        'Independent frontend and backend applications connected through a RESTful API for retrieving and managing menu data.',
        'Dish search and category filters to make the menu easier to explore on mobile devices.',
        'Helmet and CORS as part of the backend security configuration.',
      ],
    },
    stack: [
      'Vue 3',
      'Vite',
      'Tailwind CSS',
      'Google Model Viewer',
      'Node.js',
      'Express.js',
      'Helmet',
      'CORS',
      'REST API',
      'GLB',
      'USDZ',
    ],
    role: {
      es: 'Desarrollador Full Stack (Proyecto Independiente)',
      en: 'Full-Stack Developer (Independent Project)',
    },
    year: '2026',
    image: '/images/AR-Menu-Restaurant/ar-menu-demo-poster.webp',
    imageAlt: {
      es: 'Demostración en video del menú digital de Mariscos El Pirata y su visualización de platillos en 3D y realidad aumentada',
      en: 'Video demo of the Mariscos El Pirata digital menu and its 3D and augmented reality dish viewing',
    },
    media: [
      {
        type: 'video',
        src: '/images/AR-Menu-Restaurant/ar-menu-demo.mp4',
        poster: '/images/AR-Menu-Restaurant/ar-menu-demo-poster.webp',
        width: 576,
        height: 1296,
        fit: 'contain',
        autoplay: true,
        alt: {
          es: 'Demostración en video del menú digital y la visualización de platillos en 3D y realidad aumentada',
          en: 'Video demo of the digital menu and dish viewing in 3D and augmented reality',
        },
      },
    ],
    demo: null,
    repo: 'https://github.com/MiguelRamirez06/AR_Menu_Restaurant.git',
  },
  {
    id: 'mejia-hernandez-stone-restoration',
    featured: false,
    title: {
      es: 'Sitio web para Mejia Hernandez Stone Restoration',
      en: 'Website for Mejia Hernandez Stone Restoration',
    },
    client: {
      es: 'Mejia Hernandez Stone Restoration',
      en: 'Mejia Hernandez Stone Restoration',
    },
    location: {
      es: 'Moreno Valley, California',
      en: 'Moreno Valley, California',
    },
    period: {
      es: '2026',
      en: '2026',
    },
    summary: {
      es: 'Landing page bilingüe de una empresa de restauración de piedra en Moreno Valley, California, con catálogo de servicios, galería antes/después y contacto directo por WhatsApp.',
      en: 'Bilingual landing page for a stone restoration company in Moreno Valley, California, with a service catalog, before/after gallery and direct WhatsApp contact.',
    },
    problem: {
      es: 'La empresa no tenía presencia digital propia para mostrar su trabajo de pulido y restauración de mármol, granito y travertino; los clientes del Inland Empire no encontraban un lugar donde ver proyectos reales, entender el proceso ni pedir un presupuesto sin llamar a ciegas.',
      en: 'The business had no digital presence of its own to showcase its marble, granite and travertine polishing and restoration work; Inland Empire customers had nowhere to see real projects, understand the process or request a quote without calling blindly.',
    },
    description: {
      es: 'Diseñé y desarrollé una landing page bilingüe para una empresa de restauración de piedra en Moreno Valley, California. Incluye hero con llamada a la acción, comparador antes/después por tipo de superficie, catálogo de seis servicios, galería de proyectos recientes, proceso de trabajo en seis pasos, mapa de cobertura en el Inland Empire y contacto directo por WhatsApp. El sitio es completamente estático, con cambio de idioma en caliente y animaciones de scroll, y está desplegado en Vercel.',
      en: 'Designed and built a bilingual landing page for a stone restoration company in Moreno Valley, California. It includes a hero with a call to action, a before/after comparison by surface type, a catalog of six services, a recent projects gallery, a six-step work process, an Inland Empire service-area map and direct WhatsApp contact. The site is fully static, with live language switching and scroll animations, and is deployed on Vercel.',
    },
    decisions: {
      es: [
        'Vue 3 con Vite y Tailwind CSS para una landing estática y ligera, sin backend: todo el contacto se resuelve con enlaces directos a WhatsApp, teléfono y correo.',
        'Internacionalización con vue-i18n (ES/EN) persistida en localStorage, para atender tanto al público hispano como al angloparlante de la zona.',
        'Comparador interactivo antes/después con slider y pestañas por superficie (pisos, duchas, encimeras), más animaciones de aparición al hacer scroll con GSAP y Lenis.',
        'Mapa de zona de servicio con Leaflet y OpenStreetMap, y despliegue en Vercel.',
      ],
      en: [
        'Vue 3 with Vite and Tailwind CSS for a lightweight static landing page, with no backend: all contact is handled through direct WhatsApp, phone and email links.',
        'Internationalization with vue-i18n (ES/EN) persisted in localStorage, serving both the local Spanish-speaking and English-speaking audiences.',
        'Interactive before/after comparison with a slider and surface tabs (floors, showers, countertops), plus scroll-reveal animations with GSAP and Lenis.',
        'Service-area map with Leaflet and OpenStreetMap, and deployment on Vercel.',
      ],
    },
    stack: ['Vue 3', 'Vite', 'Tailwind CSS', 'vue-i18n', 'GSAP', 'Lenis', 'Leaflet', 'Vercel'],
    role: {
      es: 'Desarrollador Web (Proyecto Independiente)',
      en: 'Web Developer (Independent Project)',
    },
    year: '2026',
    image: '/images/Mejia-Serrato/mejia-serrato-demo-poster.webp',
    imageAlt: {
      es: 'Demostración en video del sitio web de Mejia Hernandez Stone Restoration',
      en: 'Video demo of the Mejia Hernandez Stone Restoration website',
    },
    media: [
      {
        type: 'video',
        src: '/images/Mejia-Serrato/mejia-serrato-demo.mp4',
        poster: '/images/Mejia-Serrato/mejia-serrato-demo-poster.webp',
        width: 576,
        height: 1296,
        fit: 'contain',
        autoplay: true,
        alt: {
          es: 'Demostración en video del sitio web bilingüe de Mejia Hernandez Stone Restoration, con catálogo de servicios, comparador antes/después y contacto por WhatsApp',
          en: 'Video demo of the Mejia Hernandez Stone Restoration bilingual website, with service catalog, before/after comparison and WhatsApp contact',
        },
      },
    ],
    demo: 'https://mejiahernandez.vercel.app/',
    repo: 'https://github.com/MiguelRamirez06/Mejia-Serrato-Web.git',
  },
  {
    id: 'grupo-sagitario-ecommerce',
    featured: false,
    title: {
      es: 'Sistema de ventas en línea para Grupo Sagitario',
      en: 'Online sales system for Grupo Sagitario',
    },
    client: {
      es: 'Grupo Sagitario',
      en: 'Grupo Sagitario',
    },
    summary: {
      es: 'Plataforma full-stack de comercio en línea para la transformación digital de la empresa: catálogo, cuentas, carrito, pagos y despliegue en producción.',
      en: 'Full-stack e-commerce platform for the company’s digital transformation: catalog, accounts, cart, payments and production deployment.',
    },
    problem: {
      es: 'Grupo Sagitario necesitaba un canal de ventas digital propio. El catálogo carecía de una plataforma para gestionar productos, cuentas y pedidos, y la base de datos requería depuración para ser confiable.',
      en: 'Grupo Sagitario needed its own digital sales channel. There was no platform to manage products, accounts and orders, and the product database needed cleanup to become reliable.',
    },
    description: {
      es: 'Colaboré en el diseño e implementación de una aplicación web full-stack con Vue.js y Node.js para gestión de productos, cuentas de usuario, carrito de compras y procesamiento de pedidos. Participé en la limpieza y normalización de más de 2,800 registros de producto, integré pagos seguros con Stripe y apoyé el despliegue en AWS (Lightsail y S3) con CI/CD en GitHub Actions. El resultado fue una plataforma lista para producción que abrió un nuevo canal de ventas y mejoró la organización del catálogo y la experiencia del usuario.',
      en: 'Collaborated on the design and implementation of a full-stack web app with Vue.js and Node.js for product management, user accounts, shopping cart and order processing. Took part in cleaning and normalizing over 2,800 product records, integrated secure payments with Stripe, and supported deployment on AWS (Lightsail and S3) with GitHub Actions CI/CD. The result was a production-ready platform that opened a new digital sales channel and improved catalog organization and user experience.',
    },
    decisions: {
      es: [
        'Vue.js en frontend y Node.js en backend para una aplicación full-stack con gestión de catálogo, cuentas, carrito y pedidos.',
        'Limpieza y normalización de más de 2,800 registros de producto para mejorar la calidad y confiabilidad de la información.',
        'Integración de Stripe para procesar pagos en línea de forma segura.',
        'Despliegue en AWS (Lightsail y S3) y flujos de CI/CD con GitHub Actions para automatizar entregas y asegurar disponibilidad.',
      ],
      en: [
        'Vue.js frontend and Node.js backend for a full-stack app covering catalog management, accounts, cart and orders.',
        'Cleaned and normalized over 2,800 product records to improve data quality and reliability.',
        'Stripe integration to process online payments securely.',
        'Deployment on AWS (Lightsail and S3) and GitHub Actions CI/CD workflows to automate releases and ensure availability.',
      ],
    },
    stack: ['Vue.js', 'Node.js', 'Stripe', 'AWS Lightsail', 'AWS S3', 'GitHub Actions'],
    role: {
      es: 'Desarrollador Full-Stack (Colaboración con Grupo Sagitario)',
      en: 'Full-Stack Developer (Collaboration with Grupo Sagitario)',
    },
    year: '2024 - 2025',
    image: '/images/Grupo-Sagitario/236bc57da990c382896c4e4de9007403.webp',
    imageAlt: {
      es: 'Vista de la plataforma de ventas en línea de Grupo Sagitario',
      en: 'View of the Grupo Sagitario online sales platform',
    },
    frameAspect: '16 / 9',
    media: [
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/236bc57da990c382896c4e4de9007403.webp',
        width: 1920,
        height: 975,
        fit: 'fill',
        alt: { es: 'Vista principal de la tienda en línea de Grupo Sagitario', en: 'Main view of the Grupo Sagitario online store' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/456fb64e587051363d11b10748bb7415.webp',
        width: 1920,
        height: 1442,
        fit: 'cover',
        alt: { es: 'Catálogo de productos de la plataforma', en: 'Product catalog on the platform' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/79b3d5db8d82570447551fbf5f9f2e2b.webp',
        width: 1920,
        height: 1771,
        fit: 'cover',
        alt: { es: 'Detalle de producto en la tienda en línea', en: 'Product detail in the online store' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/661d92c9742d03060c030456d1072638.webp',
        width: 1920,
        height: 1895,
        fit: 'cover',
        alt: { es: 'Vista de gestión y navegación de productos', en: 'Product management and browsing view' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/6c1d7c2e9cd90b8e8ca5a6f0f0f82b51.webp',
        width: 1608,
        height: 1920,
        fit: 'cover',
        alt: { es: 'Interfaz de compra y carrito', en: 'Checkout and cart interface' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/3447c7484c7b55737adc53f2fe18c635.webp',
        width: 1869,
        height: 1920,
        fit: 'cover',
        alt: { es: 'Vista de cuenta y flujo de usuario', en: 'Account and user flow view' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/8e8b317e7b38193b3fe38f64ce57fc60.webp',
        width: 1423,
        height: 1920,
        fit: 'cover',
        alt: { es: 'Pantalla de pedido y confirmación', en: 'Order and confirmation screen' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/1776480445933.webp',
        width: 1280,
        height: 720,
        fit: 'cover',
        alt: { es: 'Panel y vistas administrativas de la plataforma', en: 'Platform admin and management views' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/1777756672331.webp',
        width: 1255,
        height: 1920,
        fit: 'cover',
        alt: { es: 'Vista administrativa de productos', en: 'Administrative product view' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/1777756732553.webp',
        width: 1280,
        height: 648,
        fit: 'fill',
        alt: { es: 'Gestión de catálogo en el panel', en: 'Catalog management in the dashboard' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/1777756874978.webp',
        width: 1280,
        height: 648,
        fit: 'fill',
        alt: { es: 'Vista de operaciones y seguimiento', en: 'Operations and tracking view' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/5a0fbfb61f9c263f303b2cc75c13135f.webp',
        width: 1869,
        height: 1920,
        fit: 'cover',
        alt: { es: 'Sección de categorías de la tienda en línea', en: 'Online store categories section' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/841ad44477d505b622ae22296f60ec07.webp',
        width: 1920,
        height: 1923,
        fit: 'cover',
        alt: { es: 'Panel administrativo de gestión de usuarios', en: 'Administrative user management panel' },
      },
      {
        type: 'image',
        src: '/images/Grupo-Sagitario/a2935ddd54eb2172398a86be3e7d2dc4.webp',
        width: 1920,
        height: 1634,
        fit: 'cover',
        alt: { es: 'Sección de promociones de la tienda en línea', en: 'Online store promotions section' },
      },
    ],
    autoAdvance: true,
    demo: 'https://gruposagitarioabarrotes.com.mx/',
    repo: null,
  },
]
