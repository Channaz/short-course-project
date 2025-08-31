import 'admin-lte/plugins/jquery/jquery.min.js'
// import 'admin-lte/plugins/jquery-ui/jquery-ui.min.js'
import 'admin-lte/plugins/bootstrap/js/bootstrap.bundle.min.js'
import 'admin-lte/plugins/chart.js/Chart.min.js'
// import 'plugins/sparklines/sparkline.js'
// import 'plugins/moment/moment.min.js'
import 'admin-lte/dist/js/adminlte.min.js'
import Swal from 'sweetalert2'

import { createApp } from 'vue'
import App from './App.vue'
import { createStore } from 'vuex'

import axios from 'axios'
window.axios = axios

import router from './router'

window.Swal = Swal;

const store = createStore({
  state: {
    profile: null,
  },
  getters: {},
  mutations: {
    refreshProfile(state, newProfile) {
      state.profile = newProfile
    }
  },
  actions: {},
})

const app = createApp(App)

app.use(router)
app.use(store)
app.mount('#app')
