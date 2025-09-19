// Configuração de rotas (define quais páginas existem no sistema)
import { createRouter, createWebHistory } from "vue-router";

// Importa as páginas
import Produtos from "../pages/Produtos.vue";
import Carrinho from "../pages/Carrinho.vue";
import Cadastro from "../pages/Cadastro.vue";
import ProductDetail from "../pages/ProductDetail.vue";
import Login from "../pages/Login.vue";
import Vendas from "../pages/Vendas.vue";
import VendasAPrazo from "../pages/VendasAPrazo.vue";
import Estoque from "../pages/Estoque.vue";
import ConfirmarCompra from "../pages/ConfirmarCompra.vue";

const routes = [
  { path: "/", redirect: "/produtos" }, // redireciona para produtos ao abrir
  { path: "/produtos", component: Produtos },
  { path: "/carrinho", component: Carrinho },
  { path: "/cadastro", component: Cadastro },
  { path: "/login", component: Login},
  { path: "/vendas", component: Vendas},
  { path: "/vendas-prazo", component: VendasAPrazo},
  { path: "/estoque", component: Estoque },
   { path: "/confirmarcompra", component: ConfirmarCompra },
  { path: "/produto/:id", name: "ProdutoDetalhe", component: ProductDetail },
  
];

const router = createRouter({
  history: createWebHistory(), // usa histórico do navegador (sem # na URL)
  routes,
});

export default router;
