import { createRouter, createWebHistory } from 'vue-router'
import Product from '@/components/pages/Product.vue'
import Cart from '@/components/pages/Cart.vue'
import Login from '@/components/pages/Login.vue'
import Navbar from '@/components/includes/Navbar.vue'
import MainSidebar from '@/components/includes/MainSidebar.vue'
import ControlSidebar from '@/components/includes/ControlSidebar.vue'
import Footer from '@/components/includes/Footer.vue'
import NotFound from '@/components/NotFound.vue'
import Dashboard from '@/components/pages/Dashboard.vue'
import axios from 'axios'
import { useStore } from 'vuex'

const includes = {
  navbar: Navbar,
  mainSideBar: MainSidebar,
  controlSideBar: ControlSidebar,
  footer: Footer,
}

const routes = [
  {
    path: '/product',
    name: 'Product',
    components: {
      default: Product,
      ...includes,
    },
  },
  {
    path: '/product/category/:category_name',
    name: 'Product-Category',
    components: {
      default: Product,
      ...includes,
    },
  },
  {
    path: '/cart',
    name: 'Cart',
    components: {
      default: Cart,
      ...includes,
    },
  },
  {
    path: '/',
    name: 'Login',
    component: Login,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    components: {
      default: Dashboard,
      ...includes,
    },
  },
  {
    path: '/:path(.*)*',
    components: {
      default: NotFound,
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

const route_without_login = ['Login']
const route_with_login = ['Dashboard', 'Product', 'Cart', 'Product-Category']

router.beforeEach(async (to, from) => {
  const store = useStore() // null
  try {
    const refreshResult = await axios.post('https://dummyjson.com/auth/refresh', {
      refreshToken: localStorage.getItem('refreshToken'),
      expiresInMins: 30,
    })

    const { refreshToken, accessToken } = refreshResult.data

    const result = await axios.get('https://dummyjson.com/auth/me', {
      headers: {
        Authorization: 'Bearer ' + accessToken,
      },
    })
    localStorage.setItem('refreshToken', refreshToken)
    store.commit('refreshProfile', result.data)
  } catch (error) {
    localStorage.removeItem('refreshToken')
    store.commit('refreshProfile', null)
  }

  //before login logic
  if (!store.state.profile && route_with_login.includes(to.name)) {
    localStorage.setItem('intendedRoute', to.fullPath)
    return { name: 'Login' }
  }
  
  if (store.state.profile) {
    if (to.name === 'Login') {
      return { name: 'Dashboard' }
    }
  }
})

export default router
