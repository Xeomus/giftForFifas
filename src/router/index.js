import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import ServicesView from "../views/ServicesView.vue";
import StoreView from "../views/StoreView.vue";
import JerseysView from "../views/JerseysView.vue";
import SignedView from "../views/SignedView.vue";
import LimitedView from "../views/LimitedView.vue";
import SportsView from "../views/SportsView.vue";
import EventsView from "../views/EventsView.vue";
import TicketPurchaseView from "../views/TicketPurchaseView.vue";

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, top: 82, behavior: "smooth" };
    }

    return { top: 0 };
  },
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/sobre-nosotros", name: "about", component: AboutView },
    { path: "/servicios", name: "services", component: ServicesView },
    { path: "/tienda", name: "store", component: StoreView },
    { path: "/jerseys", name: "jerseys", component: JerseysView },
    { path: "/firmados", name: "signed", component: SignedView },
    { path: "/ediciones-limitadas", name: "limited", component: LimitedView },
    { path: "/articulos-deportivos", name: "sports", component: SportsView },
    { path: "/eventos", name: "events", component: EventsView },
    { path: "/eventos/compra", name: "ticket-purchase", component: TicketPurchaseView },
    { path: "/:pathMatch(.*)*", redirect: "/" }
  ]
});

export default router;
