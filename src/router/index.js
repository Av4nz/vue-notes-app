import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import AddNote from '@/pages/AddNote.vue'
import NoteDetail from '@/pages/NoteDetail.vue'
import EditNote from '@/pages/EditNote.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/add', name: 'add', component: AddNote },
    { path: '/note/:id', name: 'detail', component: NoteDetail, props: true },
    { path: '/edit/:id', name: 'edit', component: EditNote, props: true },
  ],
})

export default router
