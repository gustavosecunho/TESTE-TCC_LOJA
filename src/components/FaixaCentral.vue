<template>
  <div class="faixa-central">
    <slot />
  </div>
</template>

<script setup></script>

<style scoped>
.faixa-central {
  width: 80%;
  margin: 60px auto 0; /* começa abaixo da navbar */
  padding: 20px;
  background-color: #fff;

  /* Sombra suave */
  box-shadow: 0 -6px 10px -6px rgba(0, 0, 0, 0.15),
              0 4px 8px rgba(0, 0, 0, 0.1);

  display: flex;
  flex-direction: column;

  /* Faz crescer conforme o conteúdo */
  min-height: calc(100vh - 60px);
  box-sizing: border-box;
}
</style>
