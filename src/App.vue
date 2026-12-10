<script>
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import originalItems from './data/items.json'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import { filterItems, normalizeItems, newItem } from './items.js'

export default {
  components: { FilterPanel, ItemList },
  data() {
    return { items: [], filters, states, filter: 'all', query: '', loading: true, error: '',
      mode: 'success', title: '', status: 'new', priority: 1, formError: '' }
  },
  computed: {
    visibleItems() { return filterItems(this.items, this.filter, this.query) },
    count() { return this.visibleItems.length },
    itemFilters() { return this.filters.filter(entry => entry.id !== 'all') }
  },
  methods: {
    load(mode) {
      this.mode = mode
      this.loading = mode === 'loading'
      this.error = mode === 'error' ? this.states.find(state => state.state === 'error').message : ''
      this.items = mode === 'success' ? normalizeItems(originalItems) : []
      this.filter = 'all'
      this.query = ''
      this.formError = ''
    },
    add() {
      const item = newItem(this.items, this.title, this.status, this.priority)
      if (!item) { this.formError = 'Введите название'; return }
      this.items.push(item)
      this.title = ''
      this.formError = ''
    },
    remove(id) { this.items = this.items.filter(item => item.id !== id) },
    changeStatus(id, status) {
      const item = this.items.find(item => item.id === id)
      if (item) item.status = status
    }
  },
  mounted() { this.load('success') }
}
</script>
<template>
  <header><h1>Каталог задач — практическая №12</h1></header>
  <main>
    <div class="panel controls">
      <label>Проверка состояния
        <select :value="mode" @change="load($event.target.value)">
          <option v-for="state in states" :key="state.state" :value="state.state">{{ state.state }}</option>
        </select>
      </label>
      <button @click="load('success')">Восстановить данные</button>
    </div>
    <p v-if="loading" class="panel" role="status">Загрузка...</p>
    <p v-else-if="error" class="panel error" role="alert">{{ error }}</p>
    <template v-else>
      <form class="panel" @submit.prevent="add">
        <h2>Добавить задачу</h2>
        <div class="controls">
          <label>Название <input v-model="title" placeholder="Новая задача" :aria-invalid="!!formError"></label>
          <label>Статус
            <select v-model="status"><option v-for="entry in itemFilters" :key="entry.id" :value="entry.id">{{ entry.title }}</option></select>
          </label>
          <label>Приоритет <select v-model.number="priority"><option :value="1">1</option><option :value="2">2</option><option :value="3">3</option></select></label>
          <button type="submit">Добавить</button>
        </div>
        <p v-if="formError" class="error" role="alert">{{ formError }}</p>
      </form>
      <FilterPanel :filters="filters" :filter="filter" :query="query" @change-filter="filter = $event" @change-query="query = $event" />
      <p>Найдено: {{ count }} из {{ items.length }}</p>
      <p v-if="count === 0" class="panel">Нет записей</p>
      <ItemList v-else :items="visibleItems" :filters="itemFilters" @remove="remove" @change-status="changeStatus" />
    </template>
  </main>
</template>
