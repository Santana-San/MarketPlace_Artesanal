<template>
  <div class="auth-container login-page">
    <div class="auth-box">
      <div class="logo">CraftMarket</div>
      <h2>Crear cuenta</h2>

      <form @submit.prevent="register">
        <div class="form-group">
          <label for="name">Nombre completo</label>
          <input id="name" v-model="name" required />
        </div>

        <div class="form-group">
          <label for="email">Correo electrónico</label>
          <input id="email" v-model="email" type="email" required />
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input id="password" v-model="password" type="password" required />
        </div>

        <button type="submit" class="btn">Registrarse</button>

        <div class="divider">o continúa con</div>

        <div class="social-buttons">
          <button>Google</button>
          <button>Facebook</button>
        </div>

        <div class="register">
          ¿Ya tienes cuenta?
          <router-link to="/login">Inicia sesión aquí</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  setup() {
    const name = ref('')
    const email = ref('')
    const password = ref('')

    function register() {
      alert(`Registro simulado para: ${name.value}`)
    }

    // Aplica la clase exclusiva del login/registro
    onMounted(() => {
      document.body.classList.add('login-page')
    })
    onUnmounted(() => {
      document.body.classList.remove('login-page')
    })

    return { name, email, password, register }
  },
}
</script>

<style scoped>
.logo {
  font-weight: bold;
  color: #111827;
}
</style>
