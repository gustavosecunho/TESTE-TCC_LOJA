<template>
  <div class="vendas-page">
    <h1>Vendas do Dia</h1>

    <!-- Filtro de data -->
    <div class="filtros">
      <label for="data">Selecione o dia:</label>
      <input type="date" id="data" v-model="dataSelecionada" />
    </div>

    <!-- Tabela de vendas -->
    <table class="tabela-vendas">
      <thead>
        <tr>
          <th>Código Venda</th>
          <th>Código Item</th>
          <th>Nome</th>
          <th>Pagamento</th>
          <th>Valor (R$)</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <!-- Linhas existentes -->
        <tr v-for="venda in vendasFiltradas" :key="venda.id">
          <td>
            <span v-if="!venda.editando">{{ venda.codigoVenda }}</span>
            <input v-else type="number" v-model.number="venda.codigoVenda" />
          </td>
          <td>
            <span v-if="!venda.editando">{{ venda.codigoItem }}</span>
            <input v-else type="number" v-model.number="venda.codigoItem" />
          </td>
          <td>
            <span v-if="!venda.editando">{{ venda.nome }}</span>
            <input v-else type="text" v-model="venda.nome" />
          </td>
          <td>
            <span v-if="!venda.editando">{{ venda.pagamento }}</span>
            <select v-else v-model="venda.pagamento">
              <option>Dinheiro</option>
              <option>Pix</option>
              <option>Crédito</option>
              <option>Débito</option>
            </select>
          </td>
          <td>
            <span v-if="!venda.editando">{{ venda.valor.toFixed(2) }}</span>
            <input v-else type="number" v-model.number="venda.valor" min="0" step="0.01" />
          </td>
          <td>
            <button v-if="!venda.editando" @click="venda.editando = true" class="btn-acoes">Alterar</button>
            <button v-else @click="venda.editando = false" class="btn-acoes salvar">Salvar</button>
            <button @click="deletarVenda(venda.id)" class="btn-acoes deletar">Deletar</button>
          </td>
        </tr>

        <!-- Linha de adição -->
        <tr>
          <td><input type="number" v-model.number="novaVenda.codigoVenda" placeholder="Código" /></td>
          <td><input type="number" v-model.number="novaVenda.codigoItem" placeholder="Código Item" /></td>
          <td><input type="text" v-model="novaVenda.nome" placeholder="Nome" /></td>
          <td>
            <select v-model="novaVenda.pagamento">
              <option disabled value="">Selecione</option>
              <option>Dinheiro</option>
              <option>Pix</option>
              <option>Crédito</option>
              <option>Débito</option>
            </select>
          </td>
          <td><input type="number" v-model.number="novaVenda.valor" placeholder="Valor" min="0" step="0.01" /></td>
          <td>
            <button @click="adicionarVenda" class="btn-acoes">Adicionar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Total do dia -->
    <div class="total-dia">
      <strong>Total do dia: R$ {{ totalDia.toFixed(2) }}</strong>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const dataSelecionada = ref(new Date().toISOString().substr(0, 10));

const vendas = ref([
  { id: 1, data: "2025-09-10", codigoVenda: 101, codigoItem: 1, nome: "Ração Premium", pagamento: "Pix", valor: 89.90, editando: false },
  { id: 2, data: "2025-09-10", codigoVenda: 102, codigoItem: 2, nome: "Coleira Estilosa", pagamento: "Cartão", valor: 25.50, editando: false },
  { id: 3, data: "2025-09-10", codigoVenda: 103, codigoItem: 3, nome: "Brinquedo Cachorro", pagamento: "Dinheiro", valor: 15.00, editando: false },
]);

const novaVenda = ref({
  codigoVenda: null,
  codigoItem: null,
  nome: "",
  pagamento: "",
  valor: null
});

const vendasFiltradas = computed(() =>
  vendas.value.filter(v => v.data === dataSelecionada.value)
);

const totalDia = computed(() =>
  vendasFiltradas.value.reduce((acc, v) => acc + v.valor, 0)
);

// Adiciona nova venda
function adicionarVenda() {
  if (!novaVenda.value.codigoVenda || !novaVenda.value.codigoItem || !novaVenda.value.nome || !novaVenda.value.pagamento || novaVenda.value.valor === null) {
    alert("Preencha todos os campos!");
    return;
  }

  vendas.value.push({
    id: vendas.value.length + 1,
    data: dataSelecionada.value,
    editando: false,
    ...novaVenda.value
  });

  novaVenda.value = { codigoVenda: null, codigoItem: null, nome: "", pagamento: "", valor: null };
}

// Deletar venda
function deletarVenda(id) {
  if (confirm("Deseja realmente deletar esta venda?")) {
    vendas.value = vendas.value.filter(v => v.id !== id);
  }
}
</script>

<style scoped>
.vendas-page {
  padding: 100px 20px;
  min-height: 100vh;
  background-color: #f5f5f5;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.filtros {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;
}

input[type="date"],
input[type="number"],
input[type="text"],
select {
  padding: 6px 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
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

.tabela-vendas {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  table-layout: fixed; /* Comprime colunas em telas menores */
}

.tabela-vendas th,
.tabela-vendas td {
  padding: 8px;
  text-align: center;
  border-bottom: 1px solid #ddd;
  word-wrap: break-word;
  font-size: 14px;
}

.tabela-vendas th {
  background-color: #007bff;
  color: white;
}

.total-dia {
  margin-top: 20px;
  text-align: right;
  font-size: 18px;
}

/* Responsivo */
@media (max-width: 600px) {
  .tabela-vendas th,
  .tabela-vendas td {
    font-size: 12px;
    padding: 4px;
  }

  input[type="number"],
  input[type="text"],
  select {
    padding: 4px 6px;
    font-size: 12px;
  }

  .btn-acoes {
    padding: 4px 6px;
    font-size: 12px;
  }
}
</style>
