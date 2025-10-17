import { defineStore } from "pinia";

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: JSON.parse(localStorage.getItem('notes') || '[]')
  }),
  actions: {
    addNote(title, content) {
      const id = Date.now()
      this.notes.push({id, title, content})
      this.saveToLocalStorage()
    },
    updateNote(id, title, content) {
      const index = this.notes.findIndex(n => n.id === id)
      if (index !== -1) {
        this.notes[index] = {id, title, content}
        this.saveToLocalStorage()
      }
    },
    deleteNote(id) {
      this.notes = this.notes.filter(n => n.id !== id)
      this.saveToLocalStorage()
    },
    getNoteById(id) {
      return this.notes.find(n => n.id === id)
    },
    saveToLocalStorage() {
      localStorage.setItem('notes', JSON.stringify(this.notes))
    }
  }
})
