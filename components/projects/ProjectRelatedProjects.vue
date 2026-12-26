<script setup>
import ProjectCard from "./ProjectCard.vue";

defineProps({
  projects: { type: Array, required: true },
});
</script>

<template>
  <section
    v-if="projects.length"
    class="mt-10 pt-10 sm:pt-14 sm:mt-20 border-t-2 border-gray-200 dark:border-secondary-dark"
  >
    <h2
      class="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-10 text-left"
    >
      {{ $t("projects.related") }}
    </h2>
    <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      <li v-for="project in projects" :key="project.id">
        <ProjectCard :project="project" />
      </li>
    </ul>
  </section>
</template>
