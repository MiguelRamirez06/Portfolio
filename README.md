# Portfolio

Sitio de una sola página (landing larga) para un Ingeniero en Sistemas Computacionales egresado, con localidad configurable en `VITE_LOCATION`. Diseño editorial en negro, blanco hueso y dorado contenido, pensado para que un reclutador o cliente evalúe los proyectos en menos de 30 segundos: problema, decisiones técnicas, stack, rol y enlaces al código.

## Stack

- Vue 3 + Vite (Composition API, `<script setup>`, JavaScript puro, sin TypeScript)
- Tailwind CSS 3 con tokens definidos como variables CSS y extendidos en `tailwind.config.js`
- Google Fonts con `preconnect` y `display=swap`: Fraunces (títulos), Inter (cuerpo), IBM Plex Mono (metadatos)
- Sin router (anclas internas), sin librerías de UI ni scripts de terceros
- tsParticles (`@tsparticles/slim` + `@tsparticles/vue3`) para el fondo ambiental en escala de grises
- Lucide (`@lucide/vue`) para iconos SVG de trazo fino, tree-shakeable; importados uno por uno en `src/components/icons.js` para evitar abrir los más de 4000 módulos del barrel durante el build en entornos con límite bajo de descriptores; marcas de GitHub y LinkedIn en `BrandIcon.vue` (SVG inline)
- Simple Icons (`simple-icons`) para los logos de las tecnologías en la sección Stack, mapeados en `src/data/stackIcons.js`
- Embla Carousel (`embla-carousel-vue`) para galerías de imagen y video en los proyectos, con transiciones CSS suaves y avance automático cada 5 segundos en el proyecto destacado (desactivado si se prefiere movimiento reducido)
- Reveals al hacer scroll con `IntersectionObserver` nativo y CSS transitions
- Bilingüe ES / EN con i18n propio (`src/i18n/`), sin dependencias adicionales

## Correr en local

Requiere Node.js 20.19+ o 22.12+.

```bash
cp .env.example .env
npm install
npm run dev
```

Abre la URL que imprime Vite (normalmente `http://localhost:5173`). Edita `.env` con tus datos reales; los cambios se aplican al reiniciar el servidor.

## Compilar

```bash
npm run build
```

La salida estática se genera en `dist/`. Para revisarla localmente:

```bash
npm run preview
```

## Desplegar en AWS Amplify Hosting

1. Sube el repositorio a GitHub (sin `.env`, ya excluido en `.gitignore`).
2. En la consola de AWS Amplify: **Hosting → Start with a new app → Host web app → GitHub** y autoriza el acceso al repositorio.
3. Selecciona la rama principal. Amplify detecta Vite; verifica que la configuración de build sea la incluida en `amplify.yml`:
   - `preBuild`: `npm ci`
   - `build`: `npm run build`
   - `baseDirectory`: `dist`
4. En **Environment variables** de la app en Amplify, carga las mismas variables de `.env.example` con sus valores reales (`VITE_SITE_URL`, `VITE_FULL_NAME`, `VITE_LOCATION`, etc.). `VITE_*` se inyecta en tiempo de compilación, así que un cambio requiere un nuevo build.
5. Despliega. Amplify asigna un subdominio gratuito `https://<app-id>.amplifyapp.com`.

**Sobre rewrites:** este sitio es una sola landing con anclas, por lo que no necesita reglas de rewrite. Si más adelante agregas Vue Router en modo `history`, añade en Amplify (*Rewrites and redirects*) una regla que redirija `/*` hacia `/index.html` con código **200** para evitar 404 en rutas directas.

**Dominio propio más adelante:** el subdominio `amplifyapp.com` es gratuito y lo entrega Amplify; un dominio propio (por ejemplo `tudominio.com`) se registra aparte con un registrador de dominios. Una vez registrado, en Amplify ve a **Domain management → Add domain** y agrega los registros DNS `CNAME` (y `A` si lo solicita la consola) que Amplify te indique. Actualiza `VITE_SITE_URL`, el `canonical`, `og:url` y `og:image` en `index.html` con ese dominio antes de publicar.

## Estructura de carpetas

```text
portfolio/
├── public/
│   ├── cv.pdf                     Plantilla de CV, reemplazar por el real
│   ├── favicon.svg                Monograma serif «N», cambiar la inicial si aplica
│   ├── og-image.png               1200x630 para Open Graph y Twitter Card
│   ├── images/foto-perfil.webp    Retrato placeholder del hero, reemplazar por el real
│   └── images/*.webp / *.mp4      Ilustraciones editoriales y demo en video de los proyectos
├── src/
│   ├── components/
│   │   ├── AmbientBackground.vue   Humo/partículas en gris con tsParticles
│   │   ├── BrandIcon.vue           Marcas SVG de GitHub y LinkedIn
│   │   ├── icons.js                Import directo de iconos Lucide usados
│   │   ├── HeroSection.vue
│   │   ├── ProjectsSection.vue
│   │   ├── ProjectCard.vue        Variante destacada y variante lista editorial
│   │   ├── ProjectMediaCarousel.vue Galería de imágenes/videos con Embla
│   │   ├── StackSection.vue       Grupos en tarjetas con logos de tecnologías
│   │   ├── AboutSection.vue
│   │   ├── ContactSection.vue
│   │   └── SiteFooter.vue
│   ├── data/
│   │   ├── projects.js            Única fuente de datos de proyectos (ES / EN)
│   │   └── stackIcons.js          Mapa de logos de tecnologías (Simple Icons)
│   │   └── site.js                Lectura de variables VITE_ con valores por defecto
│   ├── i18n/
│   │   ├── messages.js            Textos de interfaz en español e inglés
│   │   └── index.js               Estado del idioma, persistencia y meta tags
│   ├── styles/main.css            Tokens, grano, animaciones y prefers-reduced-motion
│   ├── App.vue                    Navegación, barra de progreso y reveals
│   └── main.js
├── amplify.yml
├── .env.example
├── .gitignore
├── index.html                     Meta tags, CSP y fuentes
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Idiomas (español e inglés)

El sitio incluye un selector **ES / EN** en la barra de navegación. El idioma elegido se guarda en `localStorage` (`portfolio-locale`); en la primera visita se detecta el idioma del navegador y se usa español si no coincide. Al cambiar de idioma se actualizan `document.documentElement.lang`, el `<title>`, `description`, `og:locale`, `og:title`, `og:description` y los metadatos de Twitter. Los atributos `alt` y `aria-label` también se traducen.

- Textos de la interfaz: `src/i18n/messages.js` (claves `es` y `en`).
- Textos de proyectos: `src/data/projects.js`, con campos `{ es, en }`. También aceptan una cadena plana como fallback (se muestra igual en ambos idiomas).
- Para añadir otro idioma: agrega su objeto en `src/i18n/messages.js` y su código en `supportedLocales` en `src/i18n/index.js`.

## Fondo ambiental

El componente `src/components/AmbientBackground.vue` usa tsParticles (bundle *slim*) para dibujar un humo suave en escala de grises con opacidad muy baja, movimiento lento hacia arriba y desenfoque CSS (`blur-[14px]`), sin dorado y sin interacción con el cursor. Limita el render a 30 fps, se pausa al perder el foco o cambiar de pestaña y se detiene por completo con `prefers-reduced-motion: reduce`. Todos los parámetros (cantidad, tamaño, velocidad, opacidad, desenfoque) están en el objeto `options` de ese archivo; si prefieres un fondo estático, puedes eliminar `<AmbientBackground />` de `src/App.vue`.

El retrato del hero (`VITE_PHOTO_URL`) se centra en móvil y usa un marco con doble filete y esquinas doradas, filtro editorial desaturado (`grayscale(0.35)`, contraste y sepia suaves) y una viñeta radial; al pasar el cursor recupera color y hace un zoom sutil de `1.03`, desactivado con `prefers-reduced-motion: reduce`.

`VITE_LOCATION` se usa en el hero, en «Sobre mí» y en la meta `description` de ambos idiomas; cambiarla no requiere tocar los textos traducidos.

Nota: `public/cv.pdf` y `public/og-image.png` son archivos estáticos en español y contienen la localidad original; si cambias de ciudad o necesitas versión en inglés, regenera esos archivos.

## Agregar un proyecto nuevo

Edita únicamente `src/data/projects.js` y agrega un objeto al array `projects`:

```js
{
  id: 'identificador-unico',
  featured: false, // true para el proyecto a ancho completo
  title: { es: 'Nombre del proyecto', en: 'Project name' },
  summary: { es: 'Una línea concreta sobre qué hace.', en: 'One concrete line about what it does.' },
  problem: { es: 'Qué problema resolvía.', en: 'What problem it solved.' },
  description: { es: 'Descripción del sistema y su alcance.', en: 'System overview and scope.' },
  decisions: {
    es: ['Decisión técnica 1', 'Decisión técnica 2'],
    en: ['Technical decision 1', 'Technical decision 2'],
  },
  stack: ['Node.js', 'Vue 3', 'PostgreSQL'],
  role: { es: 'Rol desempeñado', en: 'Role' },
  year: '2026',
  image: '/images/nuevo-proyecto.webp',
  imageAlt: {
    es: 'Descripción clara de la imagen para lectores de pantalla',
    en: 'Clear description of the image for screen readers',
  },
  media: [
    { type: 'image', src: '/images/nuevo-proyecto.webp', alt: { es: 'Vista general', en: 'Overview' } },
    {
      type: 'video',
      src: '/images/nuevo-proyecto-demo.mp4',
      poster: '/images/nuevo-proyecto.webp',
      alt: { es: 'Demostración del flujo', en: 'Workflow demo' },
    },
  ],
  demo: null, // o la URL de la demo en vivo
  repo: 'https://github.com/TU-USUARIO/nuevo-proyecto',
}
```

Si `demo` es `null`, la interfaz muestra «Demo no disponible» / «Demo unavailable» y prioriza el enlace al repositorio. `media` es opcional: si se omite, se usa `image` + `imageAlt` como una sola imagen. Cada entrada es `{ type: 'image', src, alt }` o `{ type: 'video', src, poster, alt }`; el texto de `alt` acepta `{ es, en }` o cadena plana. Los archivos van en `public/images/` (WebP/AVIF para imágenes, MP4 H.264 con `poster` para videos); los videos se pausan automáticamente al cambiar de diapositiva.

## Marcadores que debes reemplazar

No se inventaron datos personales ni URLs reales. Antes de publicar, sustituye:

| Marcador | Dónde |
| --- | --- |
| `[Tu Nombre Completo]`, `tu.correo@ejemplo.com`, `https://github.com/tu-usuario`, `https://www.linkedin.com/in/tu-perfil`, `VITE_LOCATION` | `.env`, `index.html` (título, description, OG y canonical), `public/cv.pdf`, `public/og-image.png` |
| `https://tu-dominio.com` | `index.html` (canonical, og:url, og:image) y `VITE_SITE_URL` |
| `https://github.com/TU-USUARIO/...` | `src/data/projects.js` (una por proyecto) |
| Inicial `N` del monograma (favicon) | `public/favicon.svg` |
| Fotografía de perfil | `public/images/foto-perfil.webp` (o tu propia imagen en `public/images/` y `VITE_PHOTO_URL` en `.env`); recomendado WebP/AVIF 600×800 (3:4) |
| Textos de experiencia y proyectos | `src/i18n/messages.js`, `src/data/projects.js` |
| Plantilla de CV | `public/cv.pdf` (generada con campos entre corchetes) |

## Verificación

- **Accesibilidad:** HTML semántico (`header`, `main`, `section`, `footer`), un único `h1`, jerarquía de encabezados, enlace «Saltar al contenido», foco visible con anillo dorado, navegación completa por teclado (menú de hamburguesa con `aria-expanded` y cierre con `Esc`; carruseles con flechas ←/→), `alt` descriptivo en todas las imágenes y `aria-label` en videos, diapositivas inactivas con `inert`, iconos decorativos con `aria-hidden="true"`, `lang` sincronizado con el idioma activo (`es`/`en`) y botones con `aria-pressed`, contraste verificado para texto principal y secundario sobre `#0B0B0C` (el secundario `#8A8A8F` cumple WCAG AA para texto normal).
- **Rendimiento:** imágenes WebP con `width`/`height` y `loading="lazy"` (salvo la destacada y el retrato, `eager` + `fetchpriority="high"`), tsParticles *slim* limitado a 30 fps y pausado fuera de viewport, `display=swap`, sin source maps en producción, reveals con `IntersectionObserver` y scroll listener `passive` + `requestAnimationFrame`.
- **Seguridad:** sin credenciales ni claves en el repositorio; toda configuración en `VITE_*` documentada en `.env.example` y `.env` ignorado; sin `v-html` ni lectura de parámetros de URL; `rel="noopener noreferrer"` y `target="_blank"` en enlaces externos; CSP mediante meta tag; contacto por `mailto:` sin backend ni servicios de terceros; `npm audit` ejecutado antes de entregar.
- **Motion:** animaciones limitadas al hero, reveals de sección, transiciones de carrusel (opacidad + escala sutil con `cubic-bezier(0.22, 1, 0.36, 1)`) y fondo ambiental; con `prefers-reduced-motion: reduce` se desactivan las transiciones y la duración del desplazamiento de Embla.
