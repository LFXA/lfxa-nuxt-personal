// SAMPLE CONTENT: replace with real projects, newest first.
// Text lives in i18n/projects.js under items.<id>; images in public/images/projects/<id>/.
// Field reference: specs/001-projects-page/data-model.md
const sample = (n, category, publishDate, technologies, extra = {}) => {
  const id = `sample-${n}`;
  const base = `/images/projects/${id}`;
  return {
    id,
    titleKey: `projects.items.${id}.title`,
    descriptionKey: `projects.items.${id}.description`,
    objectivesKey: `projects.items.${id}.objectives`,
    clientKey: null,
    category: `projects.categories.${category}`,
    publishDate,
    img: `${base}/thumbnail.svg`,
    images: [`${base}/1.svg`, `${base}/2.svg`],
    technologies,
    liveUrl: null,
    githubUrl: "https://github.com/LFXA",
    ...extra,
  };
};

export const projectsData = [
  sample(1, "web", "2026-04-01", ["Vue.js", "Nuxt", "Tailwind CSS"], {
    liveUrl: "https://example.com",
    clientKey: "projects.items.sample-1.client",
  }),
  sample(2, "mobile", "2026-02-01", ["Kotlin"]),
  sample(3, "oss", "2025-11-01", ["Node.js"]),
  sample(4, "web", "2025-08-01", ["React", "TypeScript"]),
  sample(5, "other", "2025-05-01", ["Python"]),
  sample(6, "mobile", "2025-02-01", ["Flutter"]),
  sample(7, "web", "2024-10-01", ["Vue.js", "Pinia"]),
  sample(8, "oss", "2024-06-01", ["Java"]),
];
