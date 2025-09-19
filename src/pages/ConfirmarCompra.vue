<template>
  <div class="confirmar-page">
    <div class="card-confirmar">
      <h2>Finalizar Compra</h2>

      <!-- Retirada ou entrega -->
      <div class="secao">
        <h3>Opção de Entrega</h3>
        <label>
          <input type="radio" value="loja" v-model="opcaoEntrega" />
          Retirar na loja
        </label>
        <label>
          <input type="radio" value="entrega" v-model="opcaoEntrega" />
          Entrega em domicílio
        </label>

        <!-- Seleção de endereço se entrega -->
        <div v-if="opcaoEntrega === 'entrega'" class="enderecos">
          <h4>Selecione o endereço:</h4>
          <select v-model="enderecoSelecionado">
            <option disabled value="">Selecione um endereço</option>
            <option v-for="end in enderecos" :key="end.id" :value="end.id">
              {{ end.logradouro }}, {{ end.numero }} - {{ end.cidade }}
            </option>
          </select>
        </div>
      </div>

      <!-- Forma de pagamento -->
      <div class="secao">
        <h3>Forma de Pagamento</h3>
        <label>
          <input type="radio" value="site" v-model="formaPagamento" />
          Pagar no site (Pix)
        </label>
        <label>
          <input type="radio" value="entrega" v-model="formaPagamento" />
          Pagar na entrega
        </label>

        <!-- Pagamento no site -->
        <div v-if="formaPagamento === 'site'" class="pix-site">
          <h4>Escaneie o QR Code para pagar via Pix:</h4>
          <img src="/src/assets/QR_Code.jpg" alt="QR Code Pix" class="qrcode" />
        </div>

        <!-- Pagamento na entrega -->
        <div v-if="formaPagamento === 'entrega'" class="pagamento-entrega">
          <h4>Escolha como deseja pagar:</h4>
          <label>
            <input type="radio" value="cartao" v-model="pagamentoEntrega" />
            Cartão (maquininha)
          </label>
          <label>
            <input type="radio" value="dinheiro" v-model="pagamentoEntrega" />
            Dinheiro
          </label>
          <label>
            <input type="radio" value="pix" v-model="pagamentoEntrega" />
            Pix
          </label>

          <!-- Se for dinheiro, solicitar troco -->
          <div v-if="pagamentoEntrega === 'dinheiro'" class="troco">
            <label>Precisa de troco para quanto?</label>
            <input type="number" v-model.number="valorTroco" placeholder="Ex: 100.00" />
          </div>
        </div>
      </div>

      <!-- Botão finalizar -->
      <div class="acao-final">
        <button @click="finalizarCompra" class="btn-finalizar">Confirmar Compra</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// Opção de entrega
const opcaoEntrega = ref("loja");
const enderecos = ref([
  { id: 1, logradouro: "Rua das Flores", numero: 123, cidade: "Muriaé" },
  { id: 2, logradouro: "Av. Central", numero: 456, cidade: "Muriaé" }
]);
const enderecoSelecionado = ref("");

// Forma de pagamento
const formaPagamento = ref("");
const pagamentoEntrega = ref("");
const valorTroco = ref(null);

// Finalizar compra
function finalizarCompra() {
  if (opcaoEntrega.value === "entrega" && !enderecoSelecionado.value) {
    alert("Selecione um endereço de entrega.");
    return;
  }

  if (!formaPagamento.value) {
    alert("Selecione uma forma de pagamento.");
    return;
  }

  if (formaPagamento.value === "entrega" && !pagamentoEntrega.value) {
    alert("Selecione como deseja pagar na entrega.");
    return;
  }

  alert("Compra confirmada com sucesso!");
}
</script>

<style scoped>
.confirmar-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

.card-confirmar {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  max-width: 500px;
  width: 100%;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.secao {
  margin-bottom: 20px;
}

.secao h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

label {
  display: block;
  margin: 6px 0;
}

.enderecos select,
.troco input {
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-top: 5px;
}

.pix-site {
  margin-top: 10px;
  text-align: center;
}

.qrcode {
  width: 180px;
  margin-top: 10px;
}

.acao-final {
  text-align: center;
}

.btn-finalizar {
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  background: #007bff;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.btn-finalizar:hover {
  background: #0056b3;
}

/* Responsividade */
@media (max-width: 600px) {
  .card-confirmar {
    padding: 20px;
  }

  h2 {
    font-size: 20px;
  }

  .btn-finalizar {
    width: 100%;
  }
}
</style>
