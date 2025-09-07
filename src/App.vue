<template>
  <div id="app">
    <!-- Menu fixo no topo -->
    <Navbar />

    <!-- Aqui vai aparecer a página selecionada pela rota -->
    <router-view />
  </div>
</template>

<script setup>
// importa o menu
import Navbar from "./components/Navbar.vue";
</script>

<style>
/* Reset simples */
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>
