import {
  siNodedotjs, siVuedotjs, siJavascript, siTailwindcss, siVite,
  siPostgresql, siRedis, siDocker, siNginx, siGithub, siStripe,
  siPostman, siFigma, siSocketdotio, siPrisma, siAmazonwebservices,
  siExpress, siGithubactions,
} from 'simple-icons'

const wrap = (icon) => ({ path: icon.path, hex: icon.hex })

export const stackIcons = {
  'Node.js': wrap(siNodedotjs),
  'Vue 3': wrap(siVuedotjs),
  JavaScript: wrap(siJavascript),
  'Tailwind CSS': wrap(siTailwindcss),
  Vite: wrap(siVite),
  PostgreSQL: wrap(siPostgresql),
  Redis: wrap(siRedis),
  Docker: wrap(siDocker),
  Nginx: wrap(siNginx),
  'Git y GitHub': wrap(siGithub),
  'Git & GitHub': wrap(siGithub),
  GitHub: wrap(siGithub),
  Stripe: wrap(siStripe),
  Postman: wrap(siPostman),
  Figma: wrap(siFigma),
  'WebSockets / Socket.IO': wrap(siSocketdotio),
  'Socket.IO': wrap(siSocketdotio),
  'Prisma ORM': wrap(siPrisma),
  Prisma: wrap(siPrisma),
  'AWS Amplify': wrap(siAmazonwebservices),
  AWS: wrap(siAmazonwebservices),
  'Amazon Web Services': wrap(siAmazonwebservices),
  'APIs REST': wrap(siExpress),
  'REST APIs': wrap(siExpress),
  'CI/CD': wrap(siGithubactions),
}
