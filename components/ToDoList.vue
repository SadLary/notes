<template>
  <div class="todo-list">
    <div v-if="todos.length === 0" class="empty-state">
      Нет задач
    </div>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="emit('toggle-todo', todo.id)"
      @delete="emit('delete-todo', todo.id)"
      @update="(text) => emit('update-todo', todo.id, text)"
    />
  </div>
</template>

<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: Array
})

const emit = defineEmits([
  'toggle-todo',
  'delete-todo',
  'update-todo'
])
</script>

<style scoped lang="scss">
.todo-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.empty-state {
  text-align: center;
  color: $color-text-light;
  padding: $spacing-lg;
  font-size: 0.875rem;
}
</style>