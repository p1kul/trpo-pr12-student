<script>
import ItemCard from './ItemCard.vue'
export default {
  components: { ItemCard },
  props: { items: Array, filters: Array },
  emits: ['remove', 'change-status']
}
</script>
<template>
  <div class="grid">
    <ItemCard v-for="item in items" :key="item.id" :item="item" :filters="filters"
      @remove="$emit('remove', $event)" @change-status="(id, status) => $emit('change-status', id, status)" />
  </div>
</template>
