<script setup lang="ts">
import CustomFooter from '../components/CustomFooter.vue';
import TopMenu from '../components/TopMenu.vue';
</script>

<template>
  <top-menu />

  <router-view />

  <custom-footer />
</template>
