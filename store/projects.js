import { defineStore, acceptHMRUpdate } from "pinia";
import { projectsData } from "./projectsData";

export const useProjectsStore = defineStore("projects", {
  state: () => ({
    projects: projectsData,
    currentPage: 1,
    pageSize: 6,
    selectedCategory: null,
  }),
  getters: {
    // Unique category keys; projects without a category only show under "All"
    categories: (state) => [
      ...new Set(state.projects.map((p) => p.category).filter(Boolean)),
    ],
    filteredProjects: (state) =>
      state.selectedCategory
        ? state.projects.filter((p) => p.category === state.selectedCategory)
        : state.projects,
    paginatedProjects(state) {
      return this.filteredProjects.slice(0, state.currentPage * state.pageSize);
    },
    hasMore() {
      return this.paginatedProjects.length < this.filteredProjects.length;
    },
    getProjectById: (state) => (id) => state.projects.find((p) => p.id === id),
    // Same category first, then the rest
    getRelatedProjects:
      (state) =>
      (id, limit = 3) => {
        const current = state.projects.find((p) => p.id === id);
        if (!current) return [];
        const others = state.projects.filter((p) => p.id !== id);
        const isSame = (p) =>
          Boolean(current.category) && p.category === current.category;
        return [
          ...others.filter(isSame),
          ...others.filter((p) => !isSame(p)),
        ].slice(0, limit);
      },
  },
  actions: {
    loadMore() {
      if (this.hasMore) this.currentPage++;
    },
    setCategory(category) {
      this.selectedCategory = category || null;
      this.currentPage = 1;
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useProjectsStore, import.meta.hot));
}
