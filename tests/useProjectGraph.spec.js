import { describe, expect, it } from "vitest";
import { useProjectGraph } from "../composables/useProjectGraph";

const localePath = (to) => {
  if (typeof to === "string") return `/pt-BR/${to}`;
  if (to.params) return `/pt-BR/projetos/${to.params.id}`;
  return `/pt-BR/projetos?category=${to.query.category}`;
};
const build = (projects) =>
  useProjectGraph(projects, { t: (k) => k, localePath });
const project = (id, category, technologies) => ({
  id,
  titleKey: `${id}.title`,
  category: category && `projects.categories.${category}`,
  technologies,
});

describe("useProjectGraph", () => {
  const { nodes, edges } = build([
    project("one", "web", ["Next.js", "Python"]),
    project("two", "web", ["Python"]),
  ]);
  const node = (id) => nodes.find((n) => n.id === id);
  const links = edges.map((e) => e.id);

  it("draws the page, categories and projects as dots, technologies not", () => {
    const dots = nodes.filter((n) => n.shape === "dot").map((n) => n.id);
    expect(dots).toEqual([
      "projects",
      "project:one",
      "category:web",
      "project:two",
    ]);
    expect(node("technology:Python").shape).toBeUndefined();
  });

  it("shares categories and technologies between projects", () => {
    expect(nodes).toHaveLength(6);
    expect(links).toEqual([
      "projects>category:web",
      "category:web>project:one",
      "project:one>technology:Next.js",
      "project:one>technology:Python",
      "category:web>project:two",
      "project:two>technology:Python",
    ]);
  });

  it("gives pages a path and technologies a post tag", () => {
    expect(node("category:web").path).toBe("/pt-BR/projetos?category=web");
    expect(node("project:one").path).toBe("/pt-BR/projetos/one");
    expect(node("technology:Next.js")).toMatchObject({ tag: "nextjs" });
    expect(node("technology:Next.js").path).toBeUndefined();
  });

  it("connects a project to its topics, skipping unknown ones", () => {
    const topicNodes = [
      { id: 1, tagPt: "programacao", tagEn: "programming" },
      { id: 2, tag: "frontend" },
      { id: 3, tagPt: "pessoal", tagEn: "personal" },
    ];
    const graph = useProjectGraph(
      [
        {
          ...project("one"),
          topics: ["programming", "frontend", "unknown"],
        },
      ],
      { t: (k) => k, localePath, topicNodes },
    );
    expect(graph.edges.map((e) => e.id)).toEqual([
      "projects>project:one",
      "1>project:one",
      "2>project:one",
    ]);
  });

  it("links a project without a category straight to the page", () => {
    expect(build([project("solo")]).edges.map((e) => e.id)).toEqual([
      "projects>project:solo",
    ]);
  });
});
