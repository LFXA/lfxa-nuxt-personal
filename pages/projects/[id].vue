<script setup>
import { useProjectsStore } from "~/store/projects";
import ProjectRelatedProjects from "~/components/projects/ProjectRelatedProjects.vue";

const route = useRoute();
const localePath = useLocalePath();
const store = useProjectsStore();

const project = computed(() => store.getProjectById(route.params.id));
const related = computed(() => store.getRelatedProjects(route.params.id));

if (import.meta.server && !project.value) {
  setResponseStatus(useRequestEvent(), 404);
}

const sectionTitle =
  "font-general-medium text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2";
const linkButton =
  "px-4 py-2 rounded-lg font-general-medium text-white bg-indigo-600 hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500";
</script>

<template>
  <div
    class="container mx-auto mb-10 text-primary-dark dark:text-primary-light"
  >
    <NuxtLink
      :to="localePath('projects')"
      class="inline-block mt-10 font-medium hover:underline"
    >
      &larr; {{ $t("projects.backToProjects") }}
    </NuxtLink>

    <article v-if="project">
      <h1
        class="font-general-medium text-3xl sm:text-4xl font-bold break-words mt-10 mb-4"
      >
        {{ $t(project.titleKey) }}
      </h1>
      <p class="flex flex-wrap gap-x-6 gap-y-2 font-general-medium">
        <time v-if="project.publishDate" :datetime="project.publishDate">
          {{ formatProjectDate(project.publishDate, $i18n.locale) }}
        </time>
        <span v-if="project.category">{{ $t(project.category) }}</span>
      </p>

      <div
        v-if="project.images?.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12"
      >
        <img
          v-for="(image, index) in project.images"
          :key="image"
          :src="image"
          :alt="
            $t('projects.imageAlt', {
              title: $t(project.titleKey),
              number: index + 1,
            })
          "
          class="w-full aspect-video object-cover rounded-xl shadow-lg"
        />
      </div>

      <div class="flex flex-col sm:flex-row gap-10 mt-14">
        <div class="sm:w-1/3 space-y-7">
          <section v-if="project.clientKey">
            <h2 :class="sectionTitle">{{ $t("projects.client") }}</h2>
            <p>{{ $t(project.clientKey) }}</p>
          </section>
          <section>
            <h2 :class="sectionTitle">{{ $t("projects.objectives") }}</h2>
            <p>{{ $t(project.objectivesKey) }}</p>
          </section>
          <section v-if="project.technologies?.length">
            <h2 :class="sectionTitle">{{ $t("projects.technologies") }}</h2>
            <p>{{ project.technologies.join(", ") }}</p>
          </section>
          <div
            v-if="project.liveUrl || project.githubUrl"
            class="flex flex-wrap gap-3"
          >
            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              :class="linkButton"
              >{{ $t("projects.liveDemo") }}</a
            >
            <a
              v-if="project.githubUrl"
              :href="project.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              :class="linkButton"
              >{{ $t("projects.sourceCode") }}</a
            >
          </div>
        </div>
        <section class="sm:w-2/3">
          <h2 :class="sectionTitle">{{ $t("projects.about") }}</h2>
          <p class="text-lg whitespace-pre-line">
            {{ $t(project.descriptionKey) }}
          </p>
        </section>
      </div>

      <ProjectRelatedProjects :projects="related" />
    </article>

    <div v-else class="py-32 text-center">
      <h1 class="text-2xl">{{ $t("projects.notFound") }}</h1>
    </div>
  </div>
</template>
