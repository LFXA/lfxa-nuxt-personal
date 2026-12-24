export const projectsPagePTBR = {
  heading: "Meus Projetos",
  filterLabel: "Filtrar projetos por categoria",
  allFilter: "Todos os Projetos",
  noProjects: "Parece que ainda não há nenhum projeto.",
  noResults: "Nenhum projeto encontrado nesta categoria.",
  notFound: "Esse projeto não foi encontrado.",
  backToProjects: "Voltar aos projetos",
  about: "Sobre o projeto",
  client: "Cliente",
  objectives: "Objetivos",
  technologies: "Tecnologias",
  liveDemo: "Demo ao vivo",
  sourceCode: "Código Fonte",
  related: "Projetos Relacionados",
  imageAlt: "{title}, imagem {number}",
  categories: {
    web: "Aplicação Web",
    mobile: "Aplicativo Mobile",
    oss: "Código Aberto",
    other: "Outro",
  },
  // SAMPLE CONTENT: replace together with store/projectsData.js
  items: Object.fromEntries(
    [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [
      `sample-${n}`,
      {
        title: `Projeto de Exemplo ${n}`,
        description:
          "Texto de exemplo. Descreva aqui o que é o projeto, para quem ele foi feito e qual foi o seu papel.",
        objectives:
          "Texto de exemplo. Explique o problema que o projeto resolve.",
        client: "Cliente de Exemplo",
      },
    ]),
  ),
};

export const projectsPageENUS = {
  heading: "My Projects",
  filterLabel: "Filter projects by category",
  allFilter: "All Projects",
  noProjects: "Seems like there are no projects yet.",
  noResults: "No projects found in this category.",
  notFound: "This project could not be found.",
  backToProjects: "Back to projects",
  about: "About the project",
  client: "Client",
  objectives: "Objectives",
  technologies: "Technologies",
  liveDemo: "Live Demo",
  sourceCode: "Source Code",
  related: "Related Projects",
  imageAlt: "{title}, image {number}",
  categories: {
    web: "Web Application",
    mobile: "Mobile Application",
    oss: "Open Source",
    other: "Other",
  },
  // SAMPLE CONTENT: replace together with store/projectsData.js
  items: Object.fromEntries(
    [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [
      `sample-${n}`,
      {
        title: `Sample Project ${n}`,
        description:
          "Sample text. Describe what the project is, who it was made for and what your role was.",
        objectives: "Sample text. Explain the problem the project solves.",
        client: "Sample Client",
      },
    ]),
  ),
};
