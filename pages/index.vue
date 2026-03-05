<template>
  <div class="page-container">
    <header class="page-header">
      <h1>Мои заметки</h1>
      <p class="page-subtitle">Организуйте свои мысли и задачи</p>
      <button class="btn btn-primary btn-lg" @click="showCreateModal = true">
        + Новая заметка
      </button>
    </header>

    <div v-if="notesStore.notes.length > 0" class="notes-grid">
      <NoteCard
        v-for="note in notesStore.notes"
        :key="note.id"
        :note="note"
        @delete="confirmDelete(note.id)"
      />
    </div>

    <div v-else class="empty-state">
      <p>Пока нет заметок</p>
      <button class="btn btn-primary" @click="showCreateModal = true">
        Создать первую
      </button>
    </div>

    <Modal :is-open="showCreateModal" title="Новая заметка" @close="showCreateModal = false">
      <input
        v-model="newTitle"
        placeholder="Название..."
        @keydown.enter="create"
        class="form-input"
        autofocus
      />
      <div class="modal-actions">
        <button class="btn btn-secondary" @click="showCreateModal = false">
          Отмена
        </button>
        <button class="btn btn-primary" @click="create" :disabled="!newTitle.trim()">
          Создать
        </button>
      </div>
    </Modal>

    <ConfirmModal
      :is-open="showDeleteModal"
      title="Удалить заметку?"
      message="Это действие нельзя отменить."
      confirm-text="Удалить"
      @close="showDeleteModal = false"
      @confirm="deleteNote"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useNotesStore } from '~/stores/notesStore'
import Modal from '~/components/Modal.vue'
import ConfirmModal from '~/components/ConfirmModal.vue'
import NoteCard from '~/components/NoteCard.vue'

const notesStore = useNotesStore()
const showCreateModal = ref(false)
const showDeleteModal = ref(false)
const newTitle = ref('')
const noteToDelete = ref(null)

onMounted(() => {
  notesStore.initStore()
})

const create = () => {
  if (newTitle.value.trim()) {
    const id = notesStore.createNote(newTitle.value)
    newTitle.value = ''
    showCreateModal.value = false
    navigateTo(`/notes/${id}`)
  }
}

const confirmDelete = (id) => {
  noteToDelete.value = id
  showDeleteModal.value = true
}

const deleteNote = () => {
  if (noteToDelete.value) {
    notesStore.deleteNote(noteToDelete.value)
  }
}
</script>

<style scoped lang="scss">
.page-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: $spacing-md;
}

.page-header {
  max-width: 1200px;
  margin: 0 auto $spacing-lg;

  h1 {
    font-size: 2.25rem;
    font-weight: 700;
    color: $color-text-dark;
    margin-bottom: $spacing-sm;
  }
}

.page-subtitle {
  color: $color-text-medium;
  font-size: 0.95rem;
  margin-bottom: $spacing-sm;
}

.btn-lg {
  margin-bottom: $spacing-lg;
  padding: $spacing-md $spacing-lg;
}

.notes-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: $spacing-md;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.empty-state {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  padding: $spacing-xl * 2;

  p {
    font-size: 1.125rem;
    color: $color-text-light;
    margin-bottom: $spacing-md;
  }
}

.modal-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: flex-end;
  margin-top: $spacing-md;
}
</style>