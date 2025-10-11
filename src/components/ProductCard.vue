<template>
  <div class="card">
    <img :src="product.image" :alt="product.title" />
    <h3>{{ product.title }}</h3>
    <p>{{ formatMoney(product.price) }}</p>
    <button class="btn-secondary" @click="add">Añadir al carrito</button>
  </div>
</template>

<script>
import { saveCart, loadCart, formatMoney } from '../utils/cart.js'

export default {
  name: 'ProductCard',
  props: {
    product: Object
  },
  methods: {
    add() {
      const cart = loadCart()
      const found = cart.find((p) => p.id === this.product.id)
      if (found) {
        found.qty++
      } else {
        cart.push({ ...this.product, qty: 1 })
      }
      saveCart(cart)
      this.$emit('added')
    }
  },
  computed: {
    formatMoney() {
      return formatMoney
    }
  }
}
</script>

<style scoped>
/* La mayoría del estilo ya lo maneja styles.css */
.card img {
  max-height: 200px;
  object-fit: cover;
}
</style>
