<template>
  <div class="carrinho-page">
    <div class="carrinho-container">

      <!-- Lista de produtos -->
      <div class="produtos-lista">
        <div v-for="item in produtos" :key="item.id" class="produto-card">
          <input type="checkbox" v-model="item.selecionado" class="selecionar-item" />
          <img :src="item.imagem" :alt="item.nome" class="produto-img" />
          <div class="produto-info">
            <h3>{{ item.nome }}</h3>
            <p>Preço unitário: R$ {{ item.preco.toFixed(2) }}</p>

            <!-- Quantidade -->
            <div class="quantidade">
              <label>Qtd:</label>
              <input
                type="number"
                v-model.number="item.quantidade"
                min="1"
              />
            </div>

            <!-- Total do item -->
            <p class="preco-total-item">
              Total: R$ {{ (item.preco * item.quantidade).toFixed(2) }}
            </p>

            <div class="produto-acoes">
              <button @click="removerItem(item.id)">Remover</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Resumo da compra -->
      <div class="resumo-compra">
        <h2>Resumo da compra</h2>
        <p>Itens selecionados: {{ totalItensSelecionados }}</p>
        <p>Total dos produtos: R$ {{ totalProdutos.toFixed(2) }}</p>
        <p>Frete: R$ {{ frete.toFixed(2) }}</p>
        <p><strong>Total: R$ {{ totalCompra.toFixed(2) }}</strong></p>
        <button class="btn-finalizar" @click="finalizarCompra">Finalizar Compra</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const produtos = ref([
  { id: 1, nome: "Ração Premium", preco: 89.9, imagem: "/src/assets/raçao_premium.jpeg", selecionado: true, quantidade: 1 },
  { id: 2, nome: "Coleira Estilosa", preco: 25.5, imagem: "/src/assets/coleira_estilosa.jpeg", selecionado: true, quantidade: 1 },
  { id: 3, nome: "Brinquedo Cachorro", preco: 15.0, imagem: "/src/assets/brinquedo_cachorro.jpeg", selecionado: false, quantidade: 1 },
  { id: 1, nome: "Ração Premium", preco: 89.9, imagem: "/src/assets/raçao_premium.jpeg", selecionado: true, quantidade: 1 },
  { id: 2, nome: "Coleira Estilosa", preco: 25.5, imagem: "/src/assets/coleira_estilosa.jpeg", selecionado: true, quantidade: 1 },
  { id: 1, nome: "Ração Premium", preco: 89.9, imagem: "/src/assets/raçao_premium.jpeg", selecionado: true, quantidade: 1 },
  { id: 2, nome: "Coleira Estilosa", preco: 25.5, imagem: "/src/assets/coleira_estilosa.jpeg", selecionado: true, quantidade: 1 },
]);

const frete = ref(15.0);

const totalItensSelecionados = computed(() =>
  produtos.value.filter(p => p.selecionado).reduce((acc, p) => acc + p.quantidade, 0)
);

const totalProdutos = computed(() =>
  produtos.value.reduce((acc, p) => p.selecionado ? acc + (p.preco * p.quantidade) : acc, 0)
);

const totalCompra = computed(() => totalProdutos.value + frete.value);

function removerItem(id) {
  produtos.value = produtos.value.filter(p => p.id !== id);
}

function finalizarCompra() {
  if (totalItensSelecionados.value === 0) {
    alert("Selecione pelo menos um produto!");
    return;
  }
  alert(`Compra finalizada!\nTotal: R$ ${totalCompra.value.toFixed(2)}`);
}
</script>

<style scoped>
.carrinho-page {
  display: flex;
  justify-content: center;
  padding: 100px 20px 40px;
  background-color: #f5f5f5;
  min-height: 100vh;
  box-sizing: border-box;
}

.carrinho-container {
  display: flex;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
  flex-wrap: wrap;
}

/* Lista de produtos */
.produtos-lista {
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.produto-card {
  display: flex;
  gap: 15px;
  background: white;
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.produto-img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
}

.produto-info h3 {
  margin: 0;
  font-size: 18px;
}

.produto-info p {
  margin: 5px 0;
}

.produto-info .preco-total-item {
  font-weight: bold;
  color: #28a745;
}

.quantidade {
  margin: 5px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.quantidade input {
  width: 60px;
  padding: 4px;
  text-align: center;
}

.produto-acoes button {
  background: #ff4d4d;
  border: none;
  padding: 5px 10px;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.produto-acoes button:hover {
  background: #e60000;
}

.selecionar-item {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

/* Resumo da compra */
.resumo-compra {
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 10px;
  height: fit-content;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-finalizar {
  padding: 12px;
  background: #007bff;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
}

.btn-finalizar:hover {
  background: #0056b3;
}
/* Responsivo */
@media (max-width: 900px) {
  .carrinho-container {
    flex-direction: column;
  }

  /* Produtos sempre primeiro */
  .produtos-lista {
    order: 1;
    max-width: 600px;
  }

  /* Resumo sempre depois */
  .resumo-compra {
    order: 2; 
    max-width: 600px;
  }
}

</style>
