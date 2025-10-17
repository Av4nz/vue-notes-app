<template>
  <div class="p-4 border border-black/70 rounded-xl shadow-md">
    <div class="flex items-center justify-between">
      <h3 class="font-semibold text-xl">{{ note.title }}</h3>
      <div class="flex gap-2 flex-nowrap ml-2">
        <router-link
          :to="`/note/${note.id}`"
          class="px-4 bg-sky-600 rounded-md text-white font-semibold hover:bg-sky-500"
          >View</router-link
        >
        <router-link
          :to="`/edit/${note.id}`"
          class="px-4 bg-orange-600 rounded-md text-white font-semibold hover:bg-orange-500"
          >Edit</router-link
        >
        <button @click="$emit('deleteNote', note.id)" class="px-4 bg-red-600 rounded-md text-white font-semibold hover:bg-red-500 cursor-pointer">
          Delete
        </button>
      </div>
    </div>

    <hr class="my-2" />
    <p>
      {{ note.content }}
    </p>
  </div>
</template>

<script setup>
defineEmits(['deleteNote'])

defineProps({
  note: {
    type: Object,
    requried: true,
  },
})
</script>
