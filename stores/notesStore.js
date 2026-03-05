import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNotesStore = defineStore('todos', () => {
  const notes = ref([])
  const history = ref([])
  const historyIndex = ref(-1)
  
  const STORAGE_KEY = 'todos_app_data'
  const HISTORY_LIMIT = 50

  const initStore = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        notes.value = JSON.parse(saved)
        history.value = [{
            // можно было бы использовать lodash для дип клонирования
          notes: JSON.parse(JSON.stringify(notes.value)),
          timestamp: Date.now()
        }]
        historyIndex.value = 0
      }
    } catch (error) {
      console.error('Error loading:', error)
    }
  }

  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.value))
    } catch (error) {
      console.error('Error saving:', error)
    }
  }

  const addToHistory = () => {
    if (historyIndex.value < history.value.length - 1) {
      history.value.splice(historyIndex.value + 1)
    }
    history.value.push({
      notes: JSON.parse(JSON.stringify(notes.value)),
      timestamp: Date.now()
    })
    if (history.value.length > HISTORY_LIMIT) {
      history.value.shift()
    } else {
      historyIndex.value++
    }
    saveToStorage()
  }

  const undo = () => {
    if (historyIndex.value > 0) {
      historyIndex.value--
      notes.value = JSON.parse(JSON.stringify(history.value[historyIndex.value].notes))
      saveToStorage()
    }
  }

  const redo = () => {
    if (historyIndex.value < history.value.length - 1) {
      historyIndex.value++
      notes.value = JSON.parse(JSON.stringify(history.value[historyIndex.value].notes))
      saveToStorage()
    }
  }

  const createNote = (title) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      todos: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    notes.value.push(newNote)
    addToHistory()
    return newNote.id
  }

  const getNoteById = (id) => notes.value.find(note => note.id === id)

  const updateNote = (id, title, todos) => {
    const note = getNoteById(id)
    if (note) {
      note.title = title
      note.todos = todos
      note.updatedAt = Date.now()
      addToHistory()
    }
  }

  const deleteNote = (id) => {
    const index = notes.value.findIndex(note => note.id === id)
    if (index !== -1) {
      notes.value.splice(index, 1)
      addToHistory()
    }
  }

  const addTodo = (noteId, text) => {
    const note = getNoteById(noteId)
    if (note) {
      note.todos.push({
        id: Date.now().toString(),
        text,
        completed: false
      })
      addToHistory()
    }
  }

  const deleteTodo = (noteId, todoId) => {
    const note = getNoteById(noteId)
    if (note) {
      note.todos = note.todos.filter(t => t.id !== todoId)
      addToHistory()
    }
  }

  const updateTodo = (noteId, todoId, text, completed) => {
    const note = getNoteById(noteId)
    if (note) {
      const todo = note.todos.find(t => t.id === todoId)
      if (todo) {
        todo.text = text
        todo.completed = completed
        addToHistory()
      }
    }
  }

  const toggleTodo = (noteId, todoId) => {
    const note = getNoteById(noteId)
    if (note) {
      const todo = note.todos.find(t => t.id === todoId)
      if (todo) {
        todo.completed = !todo.completed
        addToHistory()
      }
    }
  }

  return {
    notes,
    initStore,
    createNote,
    getNoteById,
    updateNote,
    deleteNote,
    addTodo,
    deleteTodo,
    updateTodo,
    toggleTodo,
    undo,
    redo,
    canUndo: computed(() => historyIndex.value > 0),
    canRedo: computed(() => historyIndex.value < history.value.length - 1)
  }
})