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
  project("pkn-social-media", {
    category: "web",
    publishDate: "2025-07-14",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
    ],
    topics: ["programming", "frontend"],
    images: ["1.jpg", "2.jpg", "3.jpg"],
    liveUrl: "https://pkn-social-media.vercel.app",
    githubUrl: "https://github.com/LFXA/pkn-social-media",
  }),
];
