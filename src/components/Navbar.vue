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
          <router-link to="/produtos" class="menu-item" @click="fecharMenu">Produtos</router-link>
          <router-link to="/carrinho" class="menu-item" @click="fecharMenu">Carrinho</router-link>
          <router-link to="/cadastro" class="menu-item" @click="fecharMenu">Cadastro</router-link>
          <router-link to="/login" class="menu-item" @click="fecharMenu">Conectar-se</router-link>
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
  event.stopPropagation(); // evita fechar imediatamente
  menuAberto.value = !menuAberto.value;
}

function fecharMenu() {
  menuAberto.value = false;
}

// Fecha o menu ao clicar fora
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
  justify-content: center;  /* centraliza horizontalmente */
  border: 2px solid transparent; /* borda inicial invisível */
  border-radius: 8px;            /* arredonda os cantos */
  transition: border-color 0.3s;       /* transição suave */
  cursor: pointer;
}

.menu-btn:hover {
  border-color: white;            /* aparece a borda branca ao passar o mouse */
}


/* Menu lateral ocupando faixa */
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
  gap: 15px;
  margin-top: 20px;
}

.menu-list a {
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 5px;
}

.menu-list a:hover {
  background: #444;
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
