// Nodes and edges for the projects side of the graph:
// Projects -> category -> project -> technology.
// `path` is the page a node opens. Technologies have none, but share the
// dev.to tag format ("Next.js" -> "nextjs") so a post tag can reuse the node.
// A project's `topics` ("programming") connect it to the graph's `topicNodes`.
export const useProjectGraph = (
  projects,
  { t, localePath, topicNodes = [] },
) => {
  const nodes = new Map();
  const edges = new Map();

  const addNode = (node) => nodes.set(node.id, node);
  const addEdge = (from, to) => {
    const id = `${from}>${to}`;
    edges.set(id, { id, from, to });
  };

  addNode({
    id: "projects",
    label: t("menu.projects"),
    shape: "dot",
    type: "page",
    path: localePath("projects"),
  });

  projects.forEach((project) => {
    const projectId = `project:${project.id}`;
    addNode({
      id: projectId,
      label: t(project.titleKey),
      shape: "dot",
      type: "page",
      path: localePath({ name: "projects-id", params: { id: project.id } }),
    });

    if (project.category) {
      const category = project.category.split(".").pop();
      const categoryId = `category:${category}`;
      addNode({
        id: categoryId,
        label: t(project.category),
        shape: "dot",
        type: "page",
        path: localePath({ name: "projects", query: { category } }),
      });
      addEdge("projects", categoryId);
      addEdge(categoryId, projectId);
    } else {
      addEdge("projects", projectId);
    }

    project.topics?.forEach((topic) => {
      const node = topicNodes.find((n) => (n.tagEn ?? n.tag) === topic);
      if (node) addEdge(node.id, projectId);
    });

    project.technologies?.forEach((name) => {
      const technologyId = `technology:${name}`;
      addNode({
        id: technologyId,
        label: name,
        type: "technology",
        tag: name.toLowerCase().replace(/[^a-z0-9]/g, ""),
      });
      addEdge(projectId, technologyId);
    });
  });

  return { nodes: [...nodes.values()], edges: [...edges.values()] };
};
