<template>
  <div>
    <!-- Top Banner -->
    <div class="top-banner">
      🌿 Envíos gratis en compras superiores a $100.000
      <a href="#" class="shop-now">Comprar ahora</a>
    </div>

    <!-- Navbar -->
    <header class="navbar">
      <div class="navbar-left">
        <div class="logo">👜 CraftMarket</div>
        <input
          type="text"
          placeholder="Buscar productos..."
          class="search-bar"
        />
      </div>

      <div class="navbar-right">
        <router-link to="/">Inicio</router-link>
        <router-link to="/categorias">Categorías</router-link>
        <router-link to="/carrito">Carrito</router-link>
        <router-link to="/login">Login</router-link>
      </div>
    </header>

    <!-- Contenido principal -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2025 CraftMarket — Proyecto de Marketplace Artesanal</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DefaultLayout',
}
</script>

<style scoped>
/* Dejamos que la mayoría del diseño lo maneje tu styles.css */
footer {
  background: #1f2937;
  color: white;
  text-align: center;
  padding: 1.5rem 0;
  margin-top: 2rem;
}
</style>
