<template>
  <section class="m-4 max-w-[700px] flex flex-col bg-white p-4 rounded-xl">
    <div class="flex items-center justify-between">
      <h1 class="text-4xl font-bold">Note Detail</h1>
      <div v-if="note" class="flex flex-nowrap items-center gap-2">
        <router-link
          :to="`/edit/${note.id}`"
          class="px-4 py-1 bg-orange-600 rounded-md text-white font-semibold hover:bg-orange-500"
          >Edit</router-link
        >
        <button @click="handleDelete(note.id)" class="px-4 py-1 bg-red-600 rounded-md text-white font-semibold hover:bg-red-500 cursor-pointer">
          Delete
        </button>
      </div>
    </div>
    <hr class="my-2" />
    <div v-if="note" class="mt-4">
      <h2 class="text-2xl font-bold">{{ note.title }}</h2>
      <p class="mt-2">
        {{ note.content }}
      </p>
    </div>
    <div v-else>
      <p>
        Note not found
      </p>
    </div>
  </section>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useNotesStore } from '@/store/useNotesStore';
import { computed } from 'vue';
import { useToast } from 'vue-toastification';

const toast = useToast();

const route = useRoute();
const router = useRouter();
const store = useNotesStore();

const noteId = computed(() => Number(route.params.id))

const note = computed(() => store.getNoteById(noteId.value))

const handleDelete = (id) => {
  store.deleteNote(id)
  toast.success('Note Deleted Successfully')
  router.push('/')
}

</script>
