<template>
  <DefaultLayout>
    <!-- Sección Hero -->
    <section class="hero">
      <div class="hero-main">
        <div class="hero-text">
          <span class="highlight">Hecho a mano con amor</span>
          <h1>Bolso de cuero artesanal</h1>
          <p>Ahorra hasta un 30% en productos únicos creados por artesanos locales.</p>
          <button class="btn-primary">Comprar ahora</button>
        </div>
        <img src="/src/assets/bolso.jpg" alt="Bolso artesanal" />
      </div>

      <div class="hero-side">
        <div class="side-card">
          <h4>Nuevas Colecciones</h4>
          <button>Ver más</button>
        </div>
        <div class="side-card">
          <h4>Promociones</h4>
          <button>Descubrir</button>
        </div>
      </div>
    </section>

    <!-- Sección de productos -->
    <section class="container">
      <h2>Productos destacados</h2>
      <div class="product-grid">
        <ProductCard
          v-for="p in products"
          :key="p.id"
          :product="p"
          @added="refreshCart"
        />
      </div>
    </section>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '../layouts/DefaultLayout.vue'
import ProductCard from '../components/ProductCard.vue'
import { onMounted, ref } from 'vue'

export default {
  components: { DefaultLayout, ProductCard },
  setup() {
    const products = ref([])

    async function load() {
      const res = await fetch('/productos.json')
      products.value = await res.json()
    }

    onMounted(load)

    function refreshCart() {
      // placeholder para carrito
    }

    return { products, refreshCart }
  }
}
</script>

<style scoped>
img {
  border-radius: 12px;
  max-width: 100%;
}
</style>
