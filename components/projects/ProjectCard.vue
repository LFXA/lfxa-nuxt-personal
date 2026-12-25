<script setup>
defineProps({
  project: { type: Object, required: true },
});

const localePath = useLocalePath();
</script>

<template>
  <NuxtLink
    :to="localePath({ name: 'projects-id', params: { id: project.id } })"
    class="flex flex-col h-full overflow-hidden rounded-xl shadow-lg hover:shadow-xl bg-secondary-light dark:bg-ternary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
  >
    <div class="aspect-video bg-gray-200 dark:bg-secondary-dark">
      <img
        v-if="project.img"
        :src="project.img"
        alt=""
        loading="lazy"
        class="w-full h-full object-cover"
      />
    </div>
    <div class="flex flex-col flex-1 gap-2 text-center px-4 py-6">
      <h2
        class="font-general-semibold text-xl font-semibold break-words text-ternary-dark dark:text-ternary-light"
      >
        {{ $t(project.titleKey) }}
      </h2>
      <span
        v-if="project.category"
        class="font-general-medium text-lg text-ternary-dark dark:text-ternary-light"
      >
        {{ $t(project.category) }}
      </span>
      <time
        v-if="project.publishDate"
        :datetime="project.publishDate"
        class="mt-auto text-sm text-gray-600 dark:text-gray-300"
      >
        {{ formatProjectDate(project.publishDate, $i18n.locale) }}
      </time>
    </div>
  </NuxtLink>
</template>
