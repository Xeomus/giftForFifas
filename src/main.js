import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import faviconUrl from "./assets/favicon.svg";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

document.title = "Gifts for Fifas | Jerseys Retro y Memorabilia";

const favicon = document.querySelector("link[rel='icon']") || document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/svg+xml";
favicon.href = faviconUrl;
document.head.appendChild(favicon);

createApp(App).use(router).mount("#app");
