// Arquivo principal que inicia a aplicação Vue
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router"; // importa o sistema de rotas

const app = createApp(App);

app.use(router); // ativa o roteador
app.mount("#app"); // renderiza dentro da div #app no index.html
