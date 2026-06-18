import { computed, reactive, readonly } from "vue";
import productsData from "../data/products.json";
import { asset } from "../utils/assets";

const CART_STORAGE_KEY = "giftForFifasCart";
const state = reactive({
  items: readCart(),
  toast: null
});

const products = productsData.products || [];

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function persist() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
}

function showToast(message, type = "success") {
  state.toast = { message, type, id: Date.now() };
}

export function useCart() {
  const count = computed(() =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const total = computed(() =>
    state.items.reduce(
      (sum, item) => sum + (Number(item.priceValue) || 0) * item.quantity,
      0
    )
  );

  function addProduct(product) {
    if (!product) {
      return;
    }

    const existing = state.items.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      state.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        priceValue: product.priceValue || 0,
        img: product.img,
        quantity: 1
      });
    }

    persist();
    showToast(`${product.name} agregado al carrito`);
  }

  function addById(productId) {
    addProduct(products.find((product) => product.id === productId));
  }

  function remove(productId) {
    const index = state.items.findIndex((item) => item.id === productId);

    if (index >= 0) {
      state.items.splice(index, 1);
      persist();
    }
  }

  function clear() {
    state.items.splice(0);
    persist();
  }

  function checkout() {
    if (!state.items.length) {
      showToast("Tu carrito esta vacio.", "warning");
      return;
    }

    clear();
    showToast("Gracias por tu compra.");
  }

  return {
    items: readonly(state.items),
    toast: computed(() => state.toast),
    count,
    total,
    addProduct,
    addById,
    remove,
    clear,
    checkout,
    showToast,
    asset
  };
}
