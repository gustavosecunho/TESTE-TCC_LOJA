<template>
  <footer class="footer">
    <div class="footer-content">
      <!-- Logo / Nome -->
      <div class="footer-logo">MinhaLogo</div>

      <!-- Links principais -->
      <div class="footer-links">
        <router-link to="/produtos">Produtos</router-link>
        <router-link to="/carrinho">Carrinho</router-link>
        <router-link to="/cadastro">Cadastro</router-link>
        <router-link to="/login">Conectar-se</router-link>
      </div>

      <!-- Redes sociais -->
      <div class="footer-social">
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

      <!-- Direitos autorais -->
      <p class="footer-copy">© 2025 Minha Loja - Todos os direitos reservados</p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  width: 100%;          
  background: #222;    
  color: white;
  text-align: center;
  padding: 20px 10px;
  margin-top: auto;
}


.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.footer-logo {
  font-size: 18px;
  font-weight: bold;
}

.footer-links {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.footer-links a {
  color: #ccc;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: white;
}

.footer-social {
  display: flex;
  gap: 12px;
}

.footer-social img {
  width: 24px;
  height: 24px;
  cursor: pointer;
}

.footer-copy {
  font-size: 12px;
  color: #888;
}
</style>
