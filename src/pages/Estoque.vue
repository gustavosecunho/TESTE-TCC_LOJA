<template>
  <div class="estoque-page">
    <h1>Controle de Estoque</h1>

    <!-- Tabela de estoque -->
    <table class="tabela-estoque">
      <thead>
        <tr>
          <th>Código</th>
          <th>Nome</th>
          <th>Quantidade</th>
          <th>Preço Unitário (R$)</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <!-- Linhas existentes -->
        <tr v-for="item in estoque" :key="item.id">
          <td>
            <span v-if="!item.editando">{{ item.codigo }}</span>
            <input v-else type="number" v-model.number="item.codigo" />
          </td>
          <td>
            <span v-if="!item.editando">{{ item.nome }}</span>
            <input v-else type="text" v-model="item.nome" />
          </td>
          <td>
            <span v-if="!item.editando">{{ item.quantidade }}</span>
            <input v-else type="number" v-model.number="item.quantidade" min="0" />
          </td>
          <td>
            <span v-if="!item.editando">{{ item.preco.toFixed(2) }}</span>
            <input v-else type="number" v-model.number="item.preco" min="0" step="0.01" />
          </td>
          <td>
            <button v-if="!item.editando" @click="item.editando = true" class="btn-acoes">Alterar</button>
            <button v-else @click="item.editando = false" class="btn-acoes salvar">Salvar</button>
            <button @click="deletarItem(item.id)" class="btn-acoes deletar">Deletar</button>
          </td>
        </tr>

        <!-- Linha de adição -->
        <tr>
          <td><input type="number" v-model.number="novoItem.codigo" placeholder="Código" /></td>
          <td><input type="text" v-model="novoItem.nome" placeholder="Nome" /></td>
          <td><input type="number" v-model.number="novoItem.quantidade" placeholder="Qtd." min="0" /></td>
          <td><input type="number" v-model.number="novoItem.preco" placeholder="Preço" min="0" step="0.01" /></td>
          <td>
            <button @click="adicionarItem" class="btn-acoes">Adicionar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Totais -->
    <div class="totais-estoque">
      <p><strong>Total de produtos:</strong> {{ totalQuantidade }}</p>
      <p><strong>Valor total em estoque:</strong> R$ {{ valorTotal.toFixed(2) }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// Lista de produtos
const estoque = ref([
  { id: 1, codigo: 101, nome: "Ração Premium", quantidade: 20, preco: 89.90, editando: false },
  { id: 2, codigo: 102, nome: "Coleira Estilosa", quantidade: 15, preco: 25.50, editando: false },
  { id: 3, codigo: 103, nome: "Brinquedo Cachorro", quantidade: 30, preco: 15.00, editando: false },
]);

// Objeto para novo produto
const novoItem = ref({
  codigo: null,
  nome: "",
  quantidade: null,
  preco: null
});

// Computed para somatórios
const totalQuantidade = computed(() =>
  estoque.value.reduce((acc, item) => acc + item.quantidade, 0)
);

const valorTotal = computed(() =>
  estoque.value.reduce((acc, item) => acc + (item.quantidade * item.preco), 0)
);

// Adiciona item
function adicionarItem() {
  if (!novoItem.value.codigo || !novoItem.value.nome || novoItem.value.quantidade === null || novoItem.value.preco === null) {
    alert("Preencha todos os campos!");
    return;
  }

  estoque.value.push({
    id: estoque.value.length + 1,
    editando: false,
    ...novoItem.value
  });

  novoItem.value = { codigo: null, nome: "", quantidade: null, preco: null };
}

// Deleta item
function deletarItem(id) {
  if (confirm("Deseja realmente deletar este item?")) {
    estoque.value = estoque.value.filter(item => item.id !== id);
  }
}
</script>

<style scoped>
.estoque-page {
  padding: 100px 20px;
  min-height: 100vh;
  background-color: #f5f5f5;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.tabela-estoque {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  table-layout: fixed;
}

.tabela-estoque th,
.tabela-estoque td {
  padding: 8px;
  text-align: center;
  border-bottom: 1px solid #ddd;
  word-wrap: break-word;
  font-size: 14px;
}

.tabela-estoque th {
  background-color: #007bff;
  color: white;
}

.btn-acoes {
  padding: 6px 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
  margin: 2px 0;
}

.btn-acoes.salvar {
  background-color: #28a745;
}

.btn-acoes:hover {
  background-color: #0056b3;
}

.deletar {
  background-color: #ff4d4d;
}

.deletar:hover {
  background-color: #e60000;
}

.totais-estoque {
  margin-top: 20px;
  text-align: right;
  font-size: 16px;
}

/* Responsivo */
@media (max-width: 600px) {
  .tabela-estoque th,
  .tabela-estoque td {
    font-size: 12px;
    padding: 4px;
  }

  input[type="number"],
  input[type="text"] {
    padding: 4px 6px;
    font-size: 12px;
  }

  .btn-acoes {
    padding: 4px 6px;
    font-size: 12px;
  }
}
</style>
