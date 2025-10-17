<template>
  <section class="m-4 max-w-[700px] flex flex-col bg-white p-4 rounded-xl">
    <div class="flex items-center justify-between gap-4">
      <h1 class="text-4xl font-bold text-center">Vue Notes App</h1>
      <router-link
        :to="{ name: 'add' }"
        class="py-2 px-4 bg-black text-white rounded-xl font-semibold hover:bg-black/80"
        >Add Note</router-link
      >
    </div>
    <hr class="text-black/70 my-4" />

    <div v-if="notes.length" class="flex flex-col gap-4">
      <NoteCard v-for="note in notes" :key="note.id" :note="note" @deleteNote="deleteNote" />
    </div>
    <p v-else>No notes yet...</p>
  </section>
</template>

<script setup>
import { useNotesStore } from '@/store/useNotesStore'
import NoteCard from '@/components/NoteCard.vue'
import { useToast } from 'vue-toastification'
import { storeToRefs } from 'pinia'

const store = useNotesStore()
const { notes } = storeToRefs(store)

const toast = useToast()

const deleteNote = (id) => {
  store.deleteNote(id)
  toast.success('Note Deleted Successfully')
}
</script>
