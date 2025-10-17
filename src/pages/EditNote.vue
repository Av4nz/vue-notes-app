<template>
  <section class="m-4 max-w-[700px] flex flex-col bg-white p-4 rounded-xl">
    <h1 class="text-4xl font-bold text-center">Add New Note</h1>
    <hr class="my-2 mb-4" />
    <form action="" @submit.prevent="onSubmit" class="flex flex-col gap-4">
      <div>
        <label for="title" class="block mb-1 font-semibold">Title</label>
        <input type="text" id="title" v-model="title" class="w-full p-2 border rounded" />
      </div>
      <div>
        <label for="content" class="block mb-1 font-semibold">Content</label>
        <textarea
          id="content"
          v-model="content"
          rows="5"
          class="w-full p-2 border rounded"
        ></textarea>
      </div>
      <div class="flex gap-2 items-center justify-center">
        <button
          class="py-2 px-4 bg-black text-white font-semibold rounded-md cursor-pointer hover:bg-black/80"
        >
          Update Note
        </button>
        <router-link
          to="/"
          class="py-2 px-4 border border-black text-black font-semibold rounded-md cursor-pointer hover:border-black/80 hover:text-black/80"
        >
          Cancel
        </router-link>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import { useRouter, useRoute } from 'vue-router'
import { useNotesStore } from '@/store/useNotesStore'

const toast = useToast()

const router = useRouter()
const route = useRoute();
const store = useNotesStore()

const noteId = computed(() => Number(route.params.id))
const note = computed(() => store.getNoteById(noteId.value))

const title = ref(note.value.title)
const content = ref(note.value.content)

const onSubmit = () => {
  if (!title.value || !content.value) {
    toast.error('Both fields must be filled!');
    return;
  }

  store.updateNote(noteId.value, title.value, content.value)
  router.push(`/note/${noteId.value}`)
  toast.success('Note Updated Successfully')
}
</script>
