<template>
  <div class="vendas-prazo-page">
    <h1>Vendas a Prazo</h1>

    <!-- Filtro de data -->
    <div class="filtros">
      <label for="data">Selecionar data:</label>
      <input type="date" id="data" v-model="dataSelecionada" />
    </div>

    <!-- Tabela de vendas a prazo -->
    <table class="tabela-vendas">
      <thead>
        <tr>
          <th>Código Venda</th>
          <th>Cliente</th>
          <th>Produto</th>
          <th>Valor (R$)</th>
          <th>Pagamento</th>
          <th>Data de pagamento</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <!-- Linhas existentes -->
        <tr v-for="venda in vendasFiltradas" :key="venda.id">
          <td>{{ venda.codigoVenda }}</td>
          <td>{{ venda.cliente }}</td>
          <td>{{ venda.produto }}</td>
          <td>{{ venda.valor.toFixed(2) }}</td>
          <td>{{ venda.pagamento }}</td>
          <td>{{ venda.dataPagamento }}</td>
          <td>
            <button @click="alterarVenda(venda.id)" class="btn-acoes">Alterar</button>
            <button @click="deletarVenda(venda.id)" class="btn-acoes deletar">Deletar</button>
          </td>
        </tr>

        <!-- Linha para adicionar nova venda -->
        <tr>
          <td><input type="number" v-model.number="novaVenda.codigoVenda" placeholder="Código" /></td>
          <td><input type="text" v-model="novaVenda.cliente" placeholder="Nome do cliente" /></td>
          <td><input type="text" v-model="novaVenda.produto" placeholder="Produto" /></td>
          <td><input type="number" v-model.number="novaVenda.valor" placeholder="Valor" min="0" step="0.01" /></td>
          <td>
            <select v-model="novaVenda.pagamento">
              <option disabled value="">Selecione</option>
              <option>Dinheiro</option>
              <option>Pix</option>
              <option>Crédito</option>
              <option>Débito</option>
            </select>
          </td>
          <td><input type="date" v-model="novaVenda.dataPagamento" /></td>
          <td>
            <button @click="adicionarVenda" class="btn-acoes">Adicionar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Total a receber -->
    <div class="total-dia">
      <strong>Total a receber: R$ {{ totalDia.toFixed(2) }}</strong>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const dataSelecionada = ref(new Date().toISOString().substr(0, 10));

const vendas = ref([
  { id: 1, data: "2025-09-19", codigoVenda: 201, cliente: "João", produto: "Ração Premium", pagamento: "Pix", dataPagamento: "2025-09-25", valor: 89.90 },
  { id: 2, data: "2025-09-19", codigoVenda: 202, cliente: "Maria", produto: "Coleira Estilosa", pagamento: "Dinheiro", dataPagamento: "2025-09-26", valor: 25.50 },
]);

const novaVenda = ref({
  codigoVenda: null,
  cliente: "",
  produto: "",
  valor: null,
  pagamento: "",
  dataPagamento: ""
});

const vendasFiltradas = computed(() =>
  vendas.value.filter(v => v.data === dataSelecionada.value)
);

const totalDia = computed(() =>
  vendasFiltradas.value.reduce((acc, v) => acc + v.valor, 0)
);

// Funções
function adicionarVenda() {
  if (!novaVenda.value.codigoVenda || !novaVenda.value.cliente || !novaVenda.value.produto || !novaVenda.value.pagamento || !novaVenda.value.dataPagamento || novaVenda.value.valor === null) {
    alert("Preencha todos os campos!");
    return;
  }

  vendas.value.push({
    id: vendas.value.length + 1,
    data: dataSelecionada.value,
    ...novaVenda.value
  });

  novaVenda.value = { codigoVenda: null, cliente: "", produto: "", valor: null, pagamento: "", dataPagamento: "" };
}

function alterarVenda(id) {
  const venda = vendas.value.find(v => v.id === id);
  if (!venda) return;

  const cliente = prompt("Cliente:", venda.cliente);
  const produto = prompt("Produto:", venda.produto);
  const pagamento = prompt("Pagamento:", venda.pagamento);
  const valor = parseFloat(prompt("Valor (R$):", venda.valor));
  const dataPagamento = prompt("Data de pagamento:", venda.dataPagamento);

  if (cliente) venda.cliente = cliente;
  if (produto) venda.produto = produto;
  if (pagamento) venda.pagamento = pagamento;
  if (!isNaN(valor)) venda.valor = valor;
  if (dataPagamento) venda.dataPagamento = dataPagamento;
}

function deletarVenda(id) {
  if (confirm("Deseja realmente deletar esta venda?")) {
    vendas.value = vendas.value.filter(v => v.id !== id);
  }
}
</script>

<style scoped>
.vendas-prazo-page {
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
input[type="text"] {
  padding: 6px 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

select {
  padding: 6px 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
  cursor: pointer;
}

.btn-acoes {
  padding: 6px 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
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
}

.tabela-vendas th, .tabela-vendas td {
  padding: 10px;
  text-align: center;
  border-bottom: 1px solid #ddd;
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
</style>
