import { afterEach, describe, expect, it, vi } from "vitest";
import { ref } from "vue";
import { useGraph } from "../composables/useGraph";

const { handlers } = vi.hoisted(() => ({ handlers: {} }));

vi.mock("vis-network/standalone", () => ({
  DataSet: class {
    items = new Map();
    add(items) {
      [items].flat().forEach((item) => this.items.set(item.id, item));
    }

    update() {}

    map(callback) {
      return [...this.items.values()].map(callback);
    }

    get(id) {
      return this.items.get(id);
    }
  },
  Network: class {
    on(event, handler) {
      handlers[event] = handler;
    }
  },
}));

const openedBy = (node, language) => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  const graph = useGraph(ref({}), {
    getNodeColor: () => ({}),
    getNodeFont: () => ({}),
    getEdgeColor: () => ({}),
  });
  graph.nodes.add({ id: 1, ...node });
  graph.createGraph({}, {});
  graph.manageHighlight(ref(language));
  handlers.doubleClick({ nodes: [1] });
  return open.mock.calls[0]?.[0].replace(window.location.origin, "");
};

describe("double-clicking a graph node", () => {
  afterEach(() => vi.restoreAllMocks());

  const ai = { type: "tag", tagPt: "ia", tagEn: "ai" };

  it.each([
    ["the AI node in Portuguese", ai, "pt-BR", "/pt-BR/blog?tag=ia"],
    ["the AI node in English", ai, "en-US", "/en-US/blog?tag=ai"],
    [
      "a node with one tag for both languages",
      { type: "tag", tag: "frontend" },
      "pt-BR",
      "/pt-BR/blog?tag=frontend",
    ],
    [
      "a project node",
      { type: "page", path: "/pt-BR/projetos/one" },
      "pt-BR",
      "/pt-BR/projetos/one",
    ],
    ["a technology no post uses", { type: "technology" }, "pt-BR", undefined],
    ["the blog node", { type: "blog" }, "pt-BR", "/pt-BR/blog"],
  ])("opens the right page for %s", (_, node, language, path) => {
    expect(openedBy(node, language)).toBe(path);
  });
});
