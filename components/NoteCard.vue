<template>
  <div class="note-card">
    <h3 class="note-title">{{ note.title }}</h3>
    
    <div class="note-todos">
      <div
        v-for="todo in displayedTodos"
        :key="todo.id"
        class="note-todo-preview"
      >
        <input type="checkbox" :checked="todo.completed" disabled class="note-checkbox" />
        <span :class="{ completed: todo.completed }">{{ truncate(todo.text) }}</span>
      </div>
      <div v-if="remaining > 0" class="note-todo-remaining">
        +{{ remaining }} ещё...
      </div>
    </div>

    <div class="note-actions">
      <NuxtLink :to="`/notes/${note.id}`" class="btn btn-primary">
        Редактировать
      </NuxtLink>
      <button @click="handleDelete" class="btn btn-danger">
        Удалить
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  note: Object
})

const emit = defineEmits(['delete'])

const MAX = 3

const displayedTodos = computed(() => props.note.todos.slice(0, MAX))
const remaining = computed(() => Math.max(0, props.note.todos.length - MAX))

const truncate = (text) => text.length > 40 ? text.slice(0, 40) + '...' : text
const handleDelete = () => {
  emit('delete')
}
</script>

<style scoped lang="scss">
.note-card {
  background-color: $color-white;
  padding: $spacing-md;
  border-radius: $border-radius;
  border: 1px solid $color-border;
  box-shadow: $shadow-sm;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: $shadow-md;
    border-color: $color-primary;
  }
}

.note-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: $color-text-dark;
  margin-bottom: $spacing-md;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.note-todos {
  margin-bottom: $spacing-md;
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.note-todo-preview {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: 0.875rem;
  color: $color-text-medium;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &.completed {
      color: $color-text-light;
      text-decoration: line-through;
    }
  }
}

.note-checkbox {
  width: 16px;
  height: 16px;
  cursor: not-allowed;
  flex-shrink: 0;
}

.note-todo-remaining {
  font-size: 0.75rem;
  color: $color-text-light;
  margin-top: $spacing-sm;
}

.note-actions {
  display: flex;
  gap: $spacing-sm;
}
</style>