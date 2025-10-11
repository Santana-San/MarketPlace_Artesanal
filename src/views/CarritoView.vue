<template>
  <DefaultLayout>
    <div class="carrito-container">
      <h1>Tu Carrito</h1>

      <div v-if="cart.length === 0">No hay productos en el carrito.</div>

      <div v-else class="carrito-content">
        <!-- Lista de productos -->
        <div class="carrito-items">
          <div v-for="item in cart" :key="item.id" class="carrito-item">
            <img :src="item.image" alt="producto" />

            <div class="carrito-info">
              <h3>{{ item.title }}</h3>
              <p>{{ formatMoney(item.price) }}</p>
            </div>

            <div class="carrito-cantidad">
              <button @click="decr(item)">-</button>
              <input
                type="number"
                v-model.number="item.qty"
                @change="save"
                min="1"
              />
              <button @click="incr(item)">+</button>
            </div>

            <div class="carrito-total">
              {{ formatMoney(item.price * item.qty) }}
            </div>

            <button @click="remove(item.id)" class="btn-secondary">Quitar</button>
          </div>
        </div>

        <!-- Resumen -->
        <div class="carrito-resumen">
          <h2>Resumen de compra</h2>
          <div class="resumen-linea">
            <span>Subtotal</span>
            <span>{{ formatMoney(subtotal) }}</span>
          </div>
          <div class="resumen-linea">
            <span>Envío</span>
            <span>{{ formatMoney(10000) }}</span>
          </div>
          <div class="resumen-total">
            <span>Total</span>
            <span>{{ formatMoney(subtotal + 10000) }}</span>
          </div>
          <button class="btn checkout-btn" @click="checkout">
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { ref, computed } from 'vue'
import { loadCart, saveCart, formatMoney } from '../utils/cart.js'

export default {
  components: { DefaultLayout },
  setup() {
    const cart = ref(loadCart())

    function save() {
      saveCart(cart.value)
    }

    function incr(item) {
      item.qty++
      save()
    }

    function decr(item) {
      if (item.qty > 1) item.qty--
      save()
    }

    function remove(id) {
      cart.value = cart.value.filter((i) => i.id !== id)
      save()
    }

    const subtotal = computed(() =>
      cart.value.reduce((s, i) => s + i.qty * i.price, 0)
    )

    function checkout() {
      cart.value = []
      save()
      alert('Compra finalizada (simulado)')
    }

    return { cart, incr, decr, remove, save, subtotal, checkout, formatMoney }
  },
}
</script>

<style scoped>
img {
  border-radius: 8px;
}
</style>
