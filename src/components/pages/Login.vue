<template>
  <div class="login-page" style="min-height: 495.6px">
    <div class="login-box">
      <div class="login-logo">
        <a href="../../index2.html"><b>Admin</b>LTE</a>
      </div>
      <!-- /.login-logo -->
      <div class="card">
        <div class="card-body login-card-body">
          <p class="login-box-msg">Sign in to start your session</p>

          <form @submit.prevent="login">
            <div class="input-group mb-3">
              <input
                v-model="username"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': message }"
                placeholder="Username"
              />

              <div class="input-group-append">
                <div class="input-group-text">
                  <span class="fas fa-envelope"></span>
                </div>
              </div>
              <span v-if="message" class="error invalid-feedback">{{ message }}</span>
            </div>
            <div class="input-group mb-3">
              <input
                type="password"
                class="form-control"
                v-model="password"
                :class="{ 'is-invalid': message }"
                placeholder="Password"
              />
              <div class="input-group-append">
                <div class="input-group-text">
                  <span class="fas fa-lock"></span>
                </div>
              </div>
              <span v-if="message" class="error invalid-feedback">{{ message }}</span>
            </div>
            <div class="row">
              <div class="col-8">
                <div class="icheck-primary">
                  <input type="checkbox" id="remember" />
                  <label for="remember"> Remember Me </label>
                </div>
              </div>
              <!-- /.col -->
              <div class="col-4">
                <button type="submit" class="btn btn-primary btn-block" fdprocessedid="8aolgs">
                  Sign In
                </button>
              </div>
              <!-- /.col -->
            </div>
          </form>

          <!-- <div class="social-auth-links text-center mb-3">
            <p>- OR -</p>
            <a href="#" class="btn btn-block btn-primary">
              <i class="fab fa-facebook mr-2"></i> Sign in using Facebook
            </a>
            <a href="#" class="btn btn-block btn-danger">
              <i class="fab fa-google-plus mr-2"></i> Sign in using Google+
            </a>
          </div> -->
          <!-- /.social-auth-links -->

          <p class="mb-1">
            <a href="forgot-password.html">I forgot my password</a>
          </p>
          <p class="mb-0">
            <a href="register.html" class="text-center">Register a new membership</a>
          </p>
        </div>
        <!-- /.login-card-body -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import axios from 'axios'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const router = useRouter()

const store = useStore()
const profile = computed(() => store.state.profile)

const username = ref('')
const password = ref('')
const message = ref('')

const login = async () => {
  // Handle login logic here
  try {
    const res = await axios.post('https://dummyjson.com/auth/login', {
      username: username.value,
      password: password.value,
      expiresInMinutes: 30,
    })

    localStorage.setItem('refreshToken', res.data.refreshToken)
    store.commit('refreshProfile', res.data)
    // console.log('Profile after login:', profile.value)

    // Redirect to intended route if set, otherwise to dashboard
    const intendedRoute = localStorage.getItem('intendedRoute')
    if (intendedRoute) {
      localStorage.removeItem('intendedRoute')
      router.replace(intendedRoute)
    } else {
      router.replace({ name: 'Dashboard' })
    }
  } catch (error) {
    console.error(error.message)
  }
}
</script>
