<template>
  
  <div class="produtos-page">
    <!-- Faixa central -->
    <FaixaCentral> 

    <!-- Botões só aparecem para admin -->
    <div v-if="isAdmin" class="admin-actions">
      <button class="btn-admin" @click="adicionarProduto">Adicionar</button>
      <button class="btn-admin" @click="atualizarProduto">Atualizar</button>
      <button class="btn-admin" @click="deletarProduto">Deletar</button>
    </div>

    <!-- Grade de produtos -->
    <div class="grid-container">
      <router-link 
            v-for="p in produtosPagina" 
            :key="p.id" 
            :to="`/produto/${p.id}`" 
            class="product-link"
       >
            <ProductCard :produto="p" />
        </router-link>
    </div>

    <!-- Paginação -->
    <div class="pagination">
      <button @click="paginaAnterior" :disabled="paginaAtual === 1">Anterior</button>
      <span>Página {{ paginaAtual }} de {{ totalPaginas }}</span>
      <button @click="proximaPagina" :disabled="paginaAtual === totalPaginas">Próxima</button>
    </div>
    </FaixaCentral>
  </div>
  
</template>

<script setup>
import { ref, computed } from "vue";
import ProductCard from "../components/ProductCard.vue";
import FaixaCentral from "../components/FaixaCentral.vue";

// Simulação de produtos (futuramente virão do backend)
const produtos = ref([
  { 
    id: 1, 
    nome: "Ração Premium", 
    preco: 89.90, 
    imagem: "/src/assets/raçao_premium.jpeg",
    descricao: "Ração de alta qualidade para cães adultos, sabor carne.",
    opcoes: ["Sabor Carne", "Sabor Frango", "Sabor Peixe"]
  },
  { 
    id: 2, 
    nome: "Coleira Estilosa", 
    preco: 25.50, 
    imagem: "/src/assets/coleira_estilosa.jpeg",
    descricao: "Coleira confortável e estilosa para cães de todos os tamanhos.",
    opcoes: ["Vermelha", "Preta", "Azul"]
  },
  { 
    id: 3, 
    nome: "Brinquedo para cachorro", 
    preco: 15.00, 
    imagem: "/src/assets/brinquedo_cachorro.jpeg",
    descricao: "Brinquedo resistente para cães brincarem sem parar.",
    opcoes: ["Bola", "Osso", "Corda"]
  },
  { 
    id: 4, 
    nome: "Areia para gato", 
    preco: 30.00, 
    imagem: "/src/assets/arreia_gato.jpeg",
    descricao: "Areia higiênica com controle de odor.",
    opcoes: ["Natural", "Perfume Leve", "Silica"]
  },
  { 
    id: 5, 
    nome: "Petisco Natural", 
    preco: 12.90, 
    imagem: "/src/assets/petisco_natural.jpeg",
    descricao: "Petisco saudável e saboroso para seu pet.",
    opcoes: ["Frango", "Carne", "Vegetal"]
  },
  { 
    id: 6, 
    nome: "Cama Pet", 
    preco: 99.00, 
    imagem: "/src/assets/cama_pet.jpeg",
    descricao: "Cama confortável para cães e gatos descansarem.",
    opcoes: ["Pequena", "Média", "Grande"]
  },
  { 
    id: 7, 
    nome: "Shampoo Pet", 
    preco: 22.90, 
    imagem: "/src/assets/shampoo_pet.jpeg",
    descricao: "Shampoo hipoalergênico para peles sensíveis.",
    opcoes: ["Fragrância Floral", "Neutro", "Cítrico"]
  },
  { 
    id: 8, 
    nome: "Bebedouro Automático", 
    preco: 149.90, 
    imagem: "/src/assets/bebedouro_pet.jpeg",
    descricao: "Bebedouro automático que mantém água fresca sempre.",
    opcoes: ["Plástico", "Inox"]
  }
]);

// Controle de admin (por enquanto manual, depois pode ser baseado em login)
const isAdmin = ref(true);

// Paginação
const itensPorPagina = 4;
const paginaAtual = ref(1);

const totalPaginas = computed(() =>
  Math.ceil(produtos.value.length / itensPorPagina)
);

const produtosPagina = computed(() => {
  const start = (paginaAtual.value - 1) * itensPorPagina;
  return produtos.value.slice(start, start + itensPorPagina);
});

function paginaAnterior() {
  if (paginaAtual.value > 1) paginaAtual.value--;
}

function proximaPagina() {
  if (paginaAtual.value < totalPaginas.value) paginaAtual.value++;
}

// Funções admin (ainda mockadas)
function adicionarProduto() {
  alert("Funcionalidade de adicionar produto ainda não implementada!");
}

function atualizarProduto() {
  alert("Funcionalidade de atualizar produto ainda não implementada!");
}

function deletarProduto() {
  alert("Funcionalidade de deletar produto ainda não implementada!");
}
</script>

<style scoped>

.product-link {
  text-decoration: none; /* remove sublinhado */
  color: inherit;        /* mantém a cor original do card */
}

.btn-admin {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 18px;  
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.produtos-page {
  background-color: #f9f9f9;
  min-height: 100vh;
  margin: 0;
  padding: 0; /* remove padding extra */
}


.admin-actions {
  display: flex;
  justify-content: center; 
  gap: 15px;              
  margin-bottom: 30px;
}

.admin-actions button {
  padding: 8px 12px;
  background: #282828;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.admin-actions button:hover {
  background: #0056b3;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}
</style>
