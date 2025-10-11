<template>
  <DefaultLayout>
    <div class="categorias-container">
      <h1>Categorías</h1>

      <!-- Grid de categorías -->
      <div class="categorias-grid">
        <div
          v-for="c in categories"
          :key="c"
          class="categoria-card"
          :style="{ backgroundImage: `url(${c.image})` }"
          @click="select(c.name)"
        >
          <div class="overlay">{{ c.name }}</div>
        </div>
      </div>

      <!-- Productos filtrados -->
      <section v-if="selected">
        <h2>Productos en "{{ selected }}"</h2>
        <div class="product-grid">
          <ProductCard
            v-for="p in filtered"
            :key="p.id"
            :product="p"
            @added="refreshCart"
          />
        </div>
      </section>
    </div>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '../layouts/DefaultLayout.vue'
import ProductCard from '../components/ProductCard.vue'
import { ref, onMounted, computed } from 'vue'

export default {
  components: { DefaultLayout, ProductCard },
  setup() {
    const categories = ref([])
    const products = ref([])
    const selected = ref('')

    async function load() {
      // se espera que /categorias.json devuelva [{ name, image }, ...]
      const rc = await fetch('/categorias.json')
      categories.value = await rc.json()

      const rp = await fetch('/productos.json')
      products.value = await rp.json()
    }

    onMounted(load)

    function select(c) {
      selected.value = c
    }

    const filtered = computed(() =>
      products.value.filter((p) => p.category === selected.value)
    )

    function refreshCart() {}

    return { categories, selected, select, filtered, refreshCart }
  },
}
</script>

<style scoped>
/* Las clases principales vienen de tu styles.css */
.categoria-card {
  background-size: cover;
  background-position: center;
}
</style>
