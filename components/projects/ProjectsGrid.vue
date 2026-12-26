<script setup>
import { storeToRefs } from "pinia";
import ProjectCard from "./ProjectCard.vue";
import { useProjectsStore } from "~/store/projects";

const store = useProjectsStore();
const { projects, paginatedProjects, hasMore, categories, selectedCategory } =
  storeToRefs(store);

// Links such as /projects?category=web open the list already filtered
const linkedCategory = `projects.categories.${useRoute().query.category}`;
if (categories.value.includes(linkedCategory))
  store.setCategory(linkedCategory);

const sentinel = ref(null);
let observer;

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) store.loadMore();
  });

  // Re-observe after every batch: the observer only fires on changes, so a
  // sentinel that stays on screen would otherwise stop loading.
  watch(
    [sentinel, () => paginatedProjects.value.length],
    () => {
      observer.disconnect();
      if (sentinel.value) observer.observe(sentinel.value);
    },
    { immediate: true, flush: "post" },
  );
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section class="pt-10 sm:pt-20 md:pt-24 mb-10">
    <h1
      class="font-general-semibold text-center text-2xl sm:text-5xl font-semibold text-ternary-dark dark:text-ternary-light"
    >
      {{ $t("projects.heading") }}
    </h1>

    <div
      v-if="categories.length"
      class="flex justify-end mt-8 sm:mt-10 pb-3 border-b border-gray-200 dark:border-secondary-dark"
    >
      <ProjectsFilter
        :model-value="selectedCategory"
        :categories="categories"
        @update:model-value="store.setCategory($event)"
      />
    </div>

    <ul
      v-if="paginatedProjects.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-6"
    >
      <li v-for="project in paginatedProjects" :key="project.id">
        <ProjectCard :project="project" />
      </li>
    </ul>
    <p
      v-else
      role="status"
      class="py-20 text-center text-primary-dark dark:text-primary-light"
    >
      {{ $t(projects.length ? "projects.noResults" : "projects.noProjects") }}
    </p>

    <div v-if="hasMore" ref="sentinel" class="h-10" aria-hidden="true"></div>
  </section>
</template>
