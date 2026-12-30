const env = import.meta.env

export const site = {
  url: env.VITE_SITE_URL || 'https://tu-dominio.com',
  name: env.VITE_FULL_NAME || '[Tu Nombre Completo]',
  role: env.VITE_ROLE || 'Backend / Full-stack Developer',
  location: env.VITE_LOCATION || 'Yuriria, Guanajuato, México',
  email: env.VITE_EMAIL || 'tu.correo@ejemplo.com',
  github: env.VITE_GITHUB_URL || 'https://github.com/tu-usuario',
  linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/tu-perfil',
  telegram: env.VITE_TELEGRAM_URL || 'https://t.me/MiguelRmz61',
  cv: env.VITE_CV_URL || '/cv.pdf',
  photo: env.VITE_PHOTO_URL || '/images/foto-perfil.webp',
}
