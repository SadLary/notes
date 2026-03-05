<template>
  <div class="edit-container">
    
    <div class="edit-header">
      <NuxtLink to="/" class="back-link">
        Назад к заметкам
      </NuxtLink>
      <input
        v-model="title"
        class="edit-title"
      />

      <div class="edit-actions">
        <button
          @click="handleUndo"
          :disabled="!notesStore.canUndo"
          class="btn btn-secondary"
          title="Ctrl+Z"
        >
          Отменить
        </button>
        <button
          @click="handleRedo"
          :disabled="!notesStore.canRedo"
          class="btn btn-secondary"
          title="Shift+Ctrl+Z"
        >
          Повторить
        </button>
        <button @click="save" class="btn btn-success">
          Сохранить изменения
        </button>
        <button @click="showCancelModal = true" class="btn btn-warning">
          Отмена редактирования
        </button>
        <button @click="showDeleteModal = true" class="btn btn-danger">
          Удалить
        </button>
      </div>
    </div>

    <div class="edit-content">
      <div class="todos-section">
        <h2>Задачи</h2>
        
        <TodoList
          :todos="todos"
          @toggle-todo="toggle"
          @delete-todo="deleteTodo"
          @update-todo="updateTodo"
        />

        <div class="add-todo">
          <input
            v-model="newTodoText"
            @keydown.enter="addTodo"
            placeholder="Добавить новую задачу..."
            class="form-input"
          />
          <button
            @click="addTodo"
            :disabled="!newTodoText.trim()"
            class="btn btn-primary"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>

    <ConfirmModal
      :is-open="showCancelModal"
      title="Отменить редактирование?"
      message="Все несохранённые изменения будут потеряны."
      confirm-text="Отменить"
      @close="showCancelModal = false"
      @confirm="cancel"
    />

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
import { ref, computed, onMounted, watch } from 'vue'
import { useNotesStore } from '~/stores/notesStore'
import TodoList from '~/components/TodoList.vue'
import ConfirmModal from '~/components/ConfirmModal.vue'

const route = useRoute()
const router = useRouter()
const notesStore = useNotesStore()

const noteId = computed(() => route.params.id)
const note = computed(() => notesStore.getNoteById(noteId.value))

const title = ref('')
const todos = ref([])
const newTodoText = ref('')
const showCancelModal = ref(false)
const showDeleteModal = ref(false)

onMounted(() => {
  notesStore.initStore()
  if (note.value) {
    title.value = note.value.title
    todos.value = JSON.parse(JSON.stringify(note.value.todos))
  }
})

watch(() => note.value, (newNote) => {
  if (newNote) {
    title.value = newNote.title
    todos.value = JSON.parse(JSON.stringify(newNote.todos))
  }
}, { deep: true })

const save = () => {
  if (title.value.trim()) {
    notesStore.updateNote(noteId.value, title.value, todos.value)
  }
}

const addTodo = () => {
  if (newTodoText.value.trim()) {
    const todo = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: newTodoText.value,
      completed: false
    }
    todos.value.push(todo)
    newTodoText.value = ''
  }
}

const toggle = (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completed = !todo.completed
}

const deleteTodo = (id) => {
  todos.value = todos.value.filter(t => t.id !== id)
}

const updateTodo = (id, text) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.text = text
}

const handleUndo = () => {
  notesStore.undo()
  if (note.value) {
    title.value = note.value.title
    todos.value = JSON.parse(JSON.stringify(note.value.todos))
  }
}

const handleRedo = () => {
  notesStore.redo()
  if (note.value) {
    title.value = note.value.title
    todos.value = JSON.parse(JSON.stringify(note.value.todos))
  }
}

const cancel = () => {
  router.push('/')
}

const deleteNote = () => {
  notesStore.deleteNote(noteId.value)
  router.push('/')
}
</script>

<style scoped lang="scss">
@use 'sass:color';

.edit-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: $spacing-md;
}

.back-link {
  display: inline-block;
  color: $color-primary;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: $spacing-md;
  transition: all 0.2s ease;

  &:hover {
    color: color.adjust($color-primary, $lightness: -10%);
  }
}

.edit-header {
  max-width: 600px;
  margin: 0 auto $spacing-lg;
  background-color: $color-white;
  padding: $spacing-lg;
  border-radius: $border-radius;
  box-shadow: $shadow-md;
}

.edit-title {
  width: 100%;
  font-size: 2rem;
  font-weight: 700;
  color: $color-text-dark;
  border: none;
  border-bottom: 2px solid transparent;
  outline: none;
  padding-bottom: $spacing-md;
  margin-bottom: $spacing-lg;
  font-family: inherit;
  transition: all 0.2s ease;

  &:hover {
    border-bottom-color: $color-border;
  }

  &:focus {
    border-bottom-color: $color-primary;
  }
}

.edit-actions {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;

  button {
    flex: 0 1 auto;
  }

  @media (max-width: 640px) {
    gap: 6px;

    button {
      font-size: 0.875rem;
      padding: 8px 12px;
    }
  }
}

.edit-content {
  max-width: 600px;
  margin: 0 auto;
  background-color: $color-white;
  padding: $spacing-lg;
  border-radius: $border-radius;
  box-shadow: $shadow-md;
}

.todos-section {
  h2 {
    font-size: 1.25rem;
    font-weight: 600;
    color: $color-text-dark;
    margin-bottom: $spacing-md;
  }
}

.add-todo {
  display: flex;
  gap: $spacing-sm;
  margin-top: $spacing-md;
  padding-top: $spacing-md;
  border-top: 1px solid $color-border;

  input {
    flex: 1;
  }

  button {
    flex-shrink: 0;
  }
}
</style>