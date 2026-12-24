// Projects, newest first.
// Text lives in i18n/projects.js under items.<id>; images in public/images/projects/<id>/.
// Field reference: specs/001-projects-page/data-model.md
const project = (id, { images, category, ...fields }) => {
  const paths = images.map((file) => `/images/projects/${id}/${file}`);
  return {
    id,
    titleKey: `projects.items.${id}.title`,
    descriptionKey: `projects.items.${id}.description`,
    objectivesKey: `projects.items.${id}.objectives`,
    clientKey: null,
    category: `projects.categories.${category}`,
    img: paths[0],
    images: paths,
    liveUrl: null,
    githubUrl: null,
    ...fields,
  };
};

export const projectsData = [
  project("lfxa-nuxt-personal", {
    category: "web",
    publishDate: "2023-12-22",
    technologies: ["Vue.js", "Nuxt", "Pinia", "Tailwind CSS", "Vitest"],
    images: ["1.jpg", "2.jpg"],
    liveUrl: "https://lfxa.vercel.app",
    githubUrl: "https://github.com/LFXA/lfxa-nuxt-personal",
  }),
  project("pygame-pacman", {
    category: "other",
    publishDate: "2023-01-03",
    technologies: ["Python", "Pygame"],
    images: ["1.png", "2.png"],
    githubUrl: "https://github.com/LFXA/PyGamePacman",
  }),
  project("lfxa-site", {
    category: "web",
    publishDate: "2021-05-19",
    technologies: ["Vue.js", "Gridsome", "GraphQL", "Tailwind CSS", "Sass"],
    images: ["1.svg"],
    githubUrl: "https://github.com/LFXA/LFXA-Site",
  }),
  project("vuttr-api", {
    category: "oss",
    publishDate: "2019-03-11",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    images: ["1.svg"],
    githubUrl: "https://github.com/LFXA/VUTTRAPI",
  }),
];
