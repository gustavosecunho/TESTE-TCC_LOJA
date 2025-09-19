<template>
  <nav class="navbar">
    <!-- Logo -->
    <div class="logo">MinhaLogo</div>

    <!-- Barra de Pesquisa -->
    <div class="search-container">
      <input type="text" placeholder="Pesquisar..." v-model="search" />
      <button @click="buscar">🔍</button>
    </div>

    <!-- Botão três pontos -->
    <div class="menu-container">
      <button class="menu-btn" @click="toggleMenu">⋮</button>
    </div>

    <!-- Lista do menu (faixa lateral vertical com animação) -->
    <transition name="slide">
      <div v-if="menuAberto" class="menu-overlay" @click.self="fecharMenu">
        <div class="menu-list">
          <!-- Links do menu -->
          <div class="menu-items">
            <router-link to="/produtos" class="menu-item" @click="fecharMenu">Produtos</router-link>
            <router-link to="/carrinho" class="menu-item" @click="fecharMenu">Carrinho</router-link>
            <router-link to="/cadastro" class="menu-item" @click="fecharMenu">Cadastro</router-link>
            <router-link to="/login" class="menu-item" @click="fecharMenu">Conectar-se</router-link>
            <router-link to="/vendas" class="menu-item" @click="fecharMenu">Vendas</router-link>
            <router-link to="/vendas-prazo" class="menu-item" @click="fecharMenu">Vendas Prazo</router-link>
            <router-link to="/estoque" class="menu-item" @click="fecharMenu">Estoque</router-link>
          </div>

          <!-- Redes sociais (fica no final da faixa) -->
          <div class="social-section">
            <p class="social-title">REDES SOCIAIS</p>
            <br>
            <div class="social-buttons">
              <a href="https://instagram.com" target="_blank">
                <img src="/src/assets/instagram.png" alt="Instagram" />
              </a>
              <a href="https://facebook.com" target="_blank">
                <img src="/src/assets/facebook.png" alt="Facebook" />
              </a>
              <a href="mailto:exemplo@email.com">
                <img src="/src/assets/o-email.png" alt="Email" />
              </a>
              <a href="https://wa.me/5599999999999" target="_blank">
                <img src="/src/assets/whatsapp.png" alt="WhatsApp" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const search = ref("");
const menuAberto = ref(false);

function buscar() {
  alert("Buscando por: " + search.value);
}

function toggleMenu(event) {
  event.stopPropagation();
  menuAberto.value = !menuAberto.value;
}

function fecharMenu() {
  menuAberto.value = false;
}

function handleClickOutside(event) {
  const menu = document.querySelector(".menu-overlay");
  const btn = document.querySelector(".menu-btn");

  if (
    menuAberto.value &&
    menu &&
    !menu.contains(event.target) &&
    btn &&
    !btn.contains(event.target)
  ) {
    menuAberto.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
/* Barra fixa no topo */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: #222;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  z-index: 1000;
}

/* Logo */
.logo {
  font-size: 20px;
  font-weight: bold;
  margin-right: 20px;
}

/* Barra de pesquisa centralizada */
.search-container {
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 5px;
}

.search-container input {
  width: 60%;
  padding: 5px 10px;
  border-radius: 5px;
  border: none;
}

.search-container button {
  background: #555;
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
  border-radius: 5px;
}

/* Botão três pontos */
.menu-container {
  margin-left: 30px;
  margin-right: 30px;
}

.menu-btn {
  background: transparent;
  font-size: 20px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  border-radius: 8px;
  transition: border-color 0.3s;
  cursor: pointer;
}

.menu-btn:hover {
  border-color: white;
}

/* Menu lateral */
.menu-overlay {
  position: fixed;
  top: 60px; /* abaixo da navbar */
  right: 0;
  width: 200px;
  height: calc(100% - 60px);
  background: #333;
  display: flex;
  flex-direction: column;
  padding: 10px;
  z-index: 999;
}

.menu-list {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 20px 0; 
}

.menu-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
}

.menu-items a {
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 5px;
}

.menu-items a:hover {
  background: #444;
}

/* Redes sociais sempre no final */
.social-section {
  text-align: center;
  padding: 20px 0; /* mesmo espaço em cima e embaixo */
  border-top: 1px solid #444;
}

.social-title {
  font-size: 12px;
  color: #aaa;
  margin-bottom: 8px;
}

.social-buttons {
  display: flex;
  justify-content: center; /* centraliza os botões */
  gap: 10px;
}

.social-buttons img {
  width: 25px;
  height: 25px;
  cursor: pointer;
  transition: transform 0.2s;
}

.social-buttons img:hover {
  transform: scale(1.1);
}

/* Transição suave do menu */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
