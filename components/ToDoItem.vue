<template>
  <div class="todo-item">
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="emit('toggle')"
      class="todo-checkbox"
    />
    <div class="todo-text-wrapper">
      <input
        :value="todo.text"
        @blur="(e) => emit('update', e.target.value)"
        @keydown.enter="(e) => emit('update', e.target.value)"
        :class="{ completed: todo.completed }"
        class="todo-text"
      />
    </div>
    <button
      @click="emit('delete')"
      class="btn-delete"
      title="Удалить"
    >
      ✕
    </button>
  </div>
</template>

<script setup>
defineProps({
  todo: Object
})

const emit = defineEmits(['delete', 'toggle', 'update'])
</script>

<style scoped lang="scss">
@use 'sass:color';
.todo-item {
  display: flex;
  align-items: flex-start;
  gap: $spacing-md;
  padding: $spacing-md;
  background-color: $color-bg-light;
  border-radius: $border-radius;
  transition: all 0.2s ease;

  &:hover {
    background-color: color.adjust($color-bg-light, $lightness: -3%);
  }
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  margin-top: 4px;
  cursor: pointer;
  flex-shrink: 0;
  border: 2px solid $color-border;
  border-radius: 4px;
  background-color: $color-white;
  transition: all 0.2s ease;

  &:checked {
    background-color: $color-primary;
    border-color: $color-primary;
  }

  &:hover {
    border-color: $color-primary;
  }
}

.todo-text-wrapper {
  flex: 1;
  min-width: 0;
}

.todo-text {
  width: 100%;
  background-color: transparent;
  border: none;
  outline: none;
  font-size: 0.875rem;
  color: $color-text-dark;
  padding: 4px 0;
  font-family: inherit;
  transition: all 0.2s ease;

  &:focus {
    background-color: rgba($color-primary, 0.05);
    border-bottom: 2px solid $color-primary;
    padding-bottom: 2px;
  }

  &.completed {
    color: $color-text-light;
    text-decoration: line-through;
  }
}

.btn-delete {
  background: none;
  border: none;
  color: $color-danger;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    color: color.adjust($color-danger, $lightness: -10%);
    transform: scale(1.1);
  }
}
</style>