<template>
  <div class="not-found-container">
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <button @click="gobackDashboard">Go Back to Dashboard</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function gobackDashboard() {
  // router.push({ name: 'Dashboard' })  // or router.push("/dashboard")
  return router.replace({ name: 'Dashboard' }) // to replace the current route

  // push add record for route history to router
  // replace replaces the current route without adding a new record
  // so when you click back, it will not go to the previous route
  // you can use either push or replace based on your requirement
  // if you want to go back to the previous route, use push
  // if you want to replace the current route without going back, use replace
}
</script>

<style scoped>
.not-found-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  text-align: center;
}
button {
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}
button:hover {
  background-color: #369870;
}
</style>
