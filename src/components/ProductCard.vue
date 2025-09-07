<template>
  <div class="product-card">
    <img :src="produto.imagem" alt="Imagem do produto" class="product-img" />
    <h3>{{ produto.nome }}</h3>
    <p>Preço: R$ {{ produto.preco.toFixed(2) }}</p>
  </div>
</template>

<script setup>
defineProps({
  produto: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.product-card {
  background: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1); /* sombra suave */
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-5px); /* eleva levemente */
  box-shadow: 0 4px 12px rgba(0,0,0,0.15); /* sombra mais forte no hover */
}

.product-img {
  width: 100%;
  height: 150px; /* mantém a altura consistente */
  object-fit: cover; /* mantém a proporção da imagem */
  border-radius: 8px;
  margin-bottom: 10px;
}
</style>
