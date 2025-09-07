<template>
  <div class="produto-detalhes-page">
    <!-- Faixa central agora é um componente -->
    <FaixaCentral>
      <!-- Container principal: imagem + informações -->
      <div class="produto-container">
        <!-- Coluna esquerda: foto do produto -->
        <div class="produto-foto">
          <img :src="produto.imagem" :alt="produto.nome" />
        </div>

        <!-- Coluna direita: informações -->
        <div class="produto-info">
          <h1>{{ produto.nome }}</h1>
          <p class="preco">Preço unitário: R$ {{ produto.preco.toFixed(2) }}</p>

          <!-- Quantidade -->
          <div class="quantidade">
            <label for="qtd">Quantidade:</label>
            <input type="number" id="qtd" v-model.number="quantidade" min="1" />
          </div>

          <!-- Total -->
          <p class="total">Total: R$ {{ total.toFixed(2) }}</p>

          <!-- Opções (cor, sabor, tipo, etc.) -->
          <div class="opcoes">
            <label for="opcao">Opções:</label>
            <select id="opcao" v-model="opcaoSelecionada">
              <option v-for="opcao in produto.opcoes" :key="opcao" :value="opcao">{{ opcao }}</option>
            </select>
          </div>

          <!-- Botão de compra -->
          <button class="btn-comprar" @click="comprarProduto">
            Comprar
          </button>
        </div>
      </div>

      <!-- Descrição: abaixo do bloco principal -->
      <div class="descricao">
        <h3>Descrição</h3>
        <p>{{ produto.descricao }}</p>
      </div>
    </FaixaCentral>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import HeaderSidebar from "../components/Navbar.vue";
import FaixaCentral from "../components/FaixaCentral.vue"; // ✅ importamos o componente

// Dados simulados
const produtos = [
  { id: 1, nome: "Ração Premium", preco: 89.9, imagem: "/src/assets/raçao_premium.jpeg", descricao: "Ração de alta qualidade.", opcoes: ["Sabor Frango", "Sabor Carne", "Sabor Peixe"] },
  { id: 2, nome: "Coleira Estilosa", preco: 25.5, imagem: "/src/assets/coleira_estilosa.jpeg", descricao: "Coleira ajustável e bonita.", opcoes: ["Preta", "Azul", "Vermelha"] },
];

const route = useRoute();
const produtoId = Number(route.params.id);
const produto = produtos.find(p => p.id === produtoId);

const quantidade = ref(1);
const opcaoSelecionada = ref(produto.opcoes[0]);

const total = computed(() => produto.preco * quantidade.value);

function comprarProduto() {
  alert(`Comprou ${quantidade.value}x ${produto.nome} - Opção: ${opcaoSelecionada.value}\nTotal: R$ ${total.value.toFixed(2)}`);
}
</script>

<style scoped>
.produto-detalhes-page {
  background: #f5f5f5;
  min-height: 100vh;
  display: flex;
  justify-content: center;
}

/* Container principal: imagem + informações */
.produto-container {
  display: flex;
  gap: 40px;
  flex-wrap: wrap; 
  align-items: stretch;
  flex: 1;
}

/* imagem do produto */ 
.produto-foto {
  flex: 1 1 560px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.produto-foto img {
  width: 100%;
  max-width: 560px;
  height: 540px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

/* Informações do produto */
.produto-info {
  flex: 1 1 560px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: space-between;
  padding: 20px 0;
}

.produto-info h1 {
  margin: 0;
  font-size: 32px;
}

.preco, .total {
  font-size: 20px;
  font-weight: bold;
  color: #007bff;
}

.quantidade input {
  width: 80px;
  padding: 5px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.opcoes select {
  padding: 5px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.btn-comprar {
  padding: 12px 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  width: 200px;
  transition: background 0.3s;
}

.btn-comprar:hover {
  background: #0056b3;
}

/* Descrição abaixo */
.descricao {
  margin-top: 30px;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.descricao h3 {
  margin-bottom: 10px;
}
</style>
