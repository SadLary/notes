<template>
  <div class="app">
    <NuxtPage />
  </div>
</template>

<script setup>
const notesStore = useNotesStore()

onMounted(() => {
  notesStore.initStore()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: #333;
}

.app {
  width: 100%;
}
</style>