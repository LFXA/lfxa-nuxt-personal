<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, default: null },
});

const emit = defineEmits(["update:modelValue"]);
</script>

<template>
  <select
    id="projects-filter"
    name="projects-filter"
    :value="modelValue ?? ''"
    :aria-label="$t('projects.filterLabel')"
    class="font-general-medium px-4 py-2 border border-gray-200 dark:border-secondary-dark rounded-lg text-sm sm:text-md bg-secondary-light dark:bg-ternary-dark text-primary-dark dark:text-ternary-light"
    @change="emit('update:modelValue', $event.target.value || null)"
  >
    <option value="">{{ $t("projects.allFilter") }}</option>
    <option v-for="category in categories" :key="category" :value="category">
      {{ $t(category) }}
    </option>
  </select>
</template>
