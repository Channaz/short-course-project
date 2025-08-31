
<template>
  <h1>User Component</h1>
  <!-- <p>Count Clicked: {{ count }}</p> -->
  <button v-on:click="increment">Count Clicked: </button><p>{{ count }}</p>
  <i class="fas fa-user"></i>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'

const count = ref(0)

// function increment() {
//   count.value++
// }

const increment = () => {
  count.value++
}

// watch(count, (newValue) => {
//   document.title = `Count: ${newValue}`
// })

onMounted(() => {
  increment
})
</script>
