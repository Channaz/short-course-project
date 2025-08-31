<template>
  <aside class="main-sidebar sidebar-dark-primary elevation-4">
    <!-- Brand Logo -->
    <a href="index3.html" class="brand-link">
      <!-- <img
          src="dist/img/AdminLTELogo.png"
          alt="AdminLTE Logo"
          class="brand-image img-circle elevation-3"
          style="opacity: 0.8"
        /> -->
      <span class="brand-text font-weight-light">AdminLTE 3</span>
    </a>

    <!-- Sidebar -->
    <div class="sidebar">
      <!-- Sidebar user panel (optional) -->
      <div class="user-panel mt-3 pb-3 mb-3 d-flex">
        <div class="image">
          <!-- <img
              src="dist/img/user2-160x160.jpg"
              class="img-circle elevation-2"
              alt="User Image"
            /> -->
        </div>
        <div class="info">
          <a href="#" class="d-block">Alexander Pierce</a>
        </div>
      </div>

      <!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul
          class="nav nav-pills nav-sidebar flex-column"
          data-widget="treeview"
          role="menu"
          data-accordion="false"
        >
          <!-- Add icons to the links using the .nav-icon class
               with font-awesome or any other icon font library -->
          <li class="nav-item">
            <router-link :to="{ name: 'Dashboard' }" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-tachometer-alt"></i>
              <p>Dashboard</p>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="{ name: 'Product' }" class="nav-link" active-class="active">
              <!-- active-class is the class to be applied when the link is active -->
              <i class="nav-icon fas fa-cubes"></i>
              <p>
                Product
                <!-- <span class="right badge badge-danger">New</span> -->
              </p>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="{ name: 'Cart' }" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-cart-plus"></i>
              <p>
                Cart
                <!-- <span class="right badge badge-danger">New</span> -->
              </p>
            </router-link>
          </li>
          <li class="nav-item">
            <a
              href="#"
              role="button"
              @click="logout"
              class="nav-link bg-white"
              :to="{ name: 'Cart' }"
              active-class="active"
            >
              <i class="nav-icon fas fa-sign-out-alt text-danger"></i>
              <p>
                Logout
                <!-- <span class="right badge badge-danger">New</span> -->
              </p>
            </a>
          </li>
        </ul>
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'


const router = useRouter()

function logout() {
  Swal.fire({
    title: 'Are you sure to logout?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, logout!',
    timer: 3000,
    timerProgressBar: true,
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem('refreshToken')
      router.replace({ name: 'Login' })
      Swal.fire('Logged out!', 'You have been logged out.', 'success', {
        timer: 1500,
        timerProgressBar: true,
      })
    }
  })
}
</script>
