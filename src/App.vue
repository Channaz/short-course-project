<script setup>
import Navbar from './components/includes/Navbar.vue'
import MainSidebar from './components/includes/MainSidebar.vue'
import ControlSidebar from './components/includes/ControlSidebar.vue'
import Footer from './components/includes/Footer.vue'

import { ref } from 'vue'
</script>

<template>
  <!-- navbar -->
  <router-view name="navbar"></router-view>

  <router-view name="mainSideBar"></router-view>

  <router-view></router-view>

  <router-view name="controlSideBar"></router-view>

  <router-view name="footer"></router-view>
</template>

<style scoped></style>
