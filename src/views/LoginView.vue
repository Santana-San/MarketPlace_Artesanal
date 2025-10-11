<template>
  <div class="auth-container login-page">
    <div class="auth-box">
      <div class="logo">CraftMarket</div>
      <h2>Iniciar sesión</h2>

      <form @submit.prevent="login">
        <div class="form-group">
          <label for="email">Correo electrónico</label>
          <input id="email" v-model="email" type="email" required />
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input id="password" v-model="password" type="password" required />
        </div>

        <div class="options">
          <label><input type="checkbox" /> Recuérdame</label>
          <a href="#">¿Olvidaste tu contraseña?</a>
        </div>

        <button type="submit" class="btn">Ingresar</button>

        <div class="divider">o continúa con</div>

        <div class="social-buttons">
          <button>Google</button>
          <button>Facebook</button>
        </div>

        <div class="register">
          ¿No tienes cuenta?
          <router-link to="/register">Regístrate aquí</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  setup() {
    const email = ref('')
    const password = ref('')

    function login() {
      alert('Inicio de sesión simulado para: ' + email.value)
    }

    // Agregamos y removemos la clase del body para el estilo exclusivo de login
    onMounted(() => {
      document.body.classList.add('login-page')
    })
    onUnmounted(() => {
      document.body.classList.remove('login-page')
    })

    return { email, password, login }
  },
}
</script>

<style scoped>
/* Solo un detalle visual adicional, el resto lo hace styles.css */
.logo {
  font-weight: bold;
  color: #111827;
}
</style>
