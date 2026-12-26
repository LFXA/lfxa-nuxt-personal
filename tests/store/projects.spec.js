import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useProjectsStore } from "../../store/projects.js";
import { projectsData } from "../../store/projectsData.js";
import { messages } from "../../i18n/index.js";
import { formatProjectDate } from "../../composables/formatProjectDate.js";

const make = (id, category) => ({ id: String(id), category });
const resolve = (locale, key) =>
  key.split(".").reduce((node, part) => node?.[part], messages[locale]);

describe("useProjectsStore", () => {
  let store;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useProjectsStore();
    // 13 projects: 7 "web", 5 "mobile", 1 without a category
    store.projects = [
      ...Array.from({ length: 7 }, (_, i) => make(i + 1, "web")),
      ...Array.from({ length: 5 }, (_, i) => make(i + 8, "mobile")),
      make(13),
    ];
  });

  it("shows one more batch per loadMore and stops at the end", () => {
    expect(store.paginatedProjects).toHaveLength(6);
    store.loadMore();
    expect(store.paginatedProjects).toHaveLength(12);
    expect(store.hasMore).toBe(true);
    store.loadMore();
    expect(store.paginatedProjects).toHaveLength(13);
    expect(store.hasMore).toBe(false);
    store.loadMore();
    expect(store.currentPage).toBe(3);
  });

  it("has no more projects when the list exactly fills a batch", () => {
    store.projects = store.projects.slice(0, 6);
    expect(store.hasMore).toBe(false);
  });

  it("filters by category and resets the page", () => {
    store.loadMore();
    store.setCategory("mobile");
    expect(store.currentPage).toBe(1);
    expect(store.paginatedProjects.map((p) => p.id)).toEqual([
      "8",
      "9",
      "10",
      "11",
      "12",
    ]);
    store.setCategory(null);
    expect(store.filteredProjects).toHaveLength(13);
  });

  it("returns nothing for a category without projects", () => {
    store.setCategory("none");
    expect(store.paginatedProjects).toEqual([]);
    expect(store.hasMore).toBe(false);
  });

  it("lists unique categories and ignores missing ones", () => {
    expect(store.categories).toEqual(["web", "mobile"]);
  });

  it("finds a project by id", () => {
    expect(store.getProjectById("8").category).toBe("mobile");
    expect(store.getProjectById("nope")).toBeUndefined();
  });

  it("relates projects of the same category first, never itself", () => {
    expect(store.getRelatedProjects("12", 5).map((p) => p.id)).toEqual([
      "8",
      "9",
      "10",
      "11",
      "1",
    ]);
    expect(store.getRelatedProjects("13").map((p) => p.id)).toEqual([
      "1",
      "2",
      "3",
    ]);
    expect(store.getRelatedProjects("nope")).toEqual([]);
  });
});

describe("projectsData", () => {
  it("has unique ids", () => {
    const ids = projectsData.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(["en-US", "pt-BR"])("has every text in %s", (locale) => {
    for (const p of projectsData) {
      const keys = [p.titleKey, p.descriptionKey, p.objectivesKey];
      for (const key of [...keys, p.category, p.clientKey].filter(Boolean)) {
        expect(resolve(locale, key), key).toBeTypeOf("string");
      }
    }
  });
});

describe("formatProjectDate", () => {
  it("keeps the calendar day and follows the locale", () => {
    expect(formatProjectDate("2026-04-01", "en-US")).toBe("April 1, 2026");
    expect(formatProjectDate("2026-04-01", "pt-BR")).toBe("1 de abril de 2026");
  });
});
