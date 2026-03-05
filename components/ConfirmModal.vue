<template>
  <Modal :is-open="isOpen" :title="title" @close="emit('close')">
    <p class="confirm-message">{{ message }}</p>
    <div class="confirm-buttons">
      <button class="btn btn-secondary" @click="emit('close')">
        Отмена
      </button>
      <button class="btn btn-danger" @click="handleConfirm">
        {{ confirmText || 'Подтвердить' }}
      </button>
    </div>
  </Modal>
</template>

<script setup>
import Modal from './Modal.vue'

defineProps({
  isOpen: Boolean,
  title: String,
  message: String,
  confirmText: String
})

const emit = defineEmits(['close', 'confirm'])

const handleConfirm = () => {
  emit('confirm')
  emit('close')
}
</script>

<style scoped lang="scss">
.confirm-message {
  color: $color-text-medium;
  margin-bottom: $spacing-lg;
  line-height: 1.6;
}

.confirm-buttons {
  display: flex;
  gap: $spacing-md;
  justify-content: flex-end;
}
</style>