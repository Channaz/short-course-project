<template>
  <div class="content-wrapper">
    <div class="content">
      <div class="container-fluid">
        <div class="row">
          <div v-for="p in products" :key="p.id" class="col-3">
            <div class="card card-success card-outline">
              <div class="card-body box-profile">
                <div class="text-center">
                  <img
                    class="profile-user-img img-fluid img-circle"
                    :src="p.thumbnail"
                    alt="User profile picture"
                  />
                </div>
                <h3 class="profile-username text-center">{{ p.title }}</h3>
                <p class="text-muted text-center">{{ p.brand }}</p>
                <ul class="list-group list-group-unordered mb-3">
                  <li class="list-group-item">
                    <b>Price: </b> <a class="float-right">${{ p.price }}</a>
                  </li>
                  <li class="list-group-item">
                    <b>Discount: </b> <a class="float-right">{{ p.discountPercentage }}%</a>
                  </li>
                  <li class="list-group-item">
                    <b>Category: </b>
                    <router-link
                      class="float-right"
                      :to="{ name: 'Product-Category', params: { category_name: p.category } }"
                      >{{ p.category }}</router-link
                    >
                  </li>
                  <li class="list-group-item">
                    <span>Ship:</span
                    ><a class="float-right text-info">{{ p.shippingInformation }}</a>
                  </li>
                </ul>

                <div class="d-flex justify-content-between">
                  <a href="#" class="btn btn-primary"><b>Add to cart</b></a>
                  <a href="#" class="btn btn-outline-success"><b>View details</b></a>
                </div>
                <!-- /.card-body -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { getAllProducts, getProductsByCategory } from '@/api/product-api'
import { useRoute } from 'vue-router'

const products = ref([])
const loading = ref(false)
const error = ref(null)
const route = useRoute()

watch(
  () => route.params.category_name,
  async function (newValue, oldValue) {
    try {
      let productsRes = null
      if (route.name === 'Product') {
        productsRes = await getAllProducts()
      } else {
        productsRes = await getProductsByCategory(route.params.category_name)
      }

      products.value = productsRes.products
    } catch (error) {}
  },
  { immediate: true },
)

// const fetchProducts = async () => {
//   loading.value = true
//   error.value = null
//   try {
//     const res = await getAllProducts();
//     products.value = res.products;
//   } catch (err) {
//     error.value = 'Failed to fetch products'
//   } finally {
//     loading.value = false
//   }
// }

// onMounted(() => {
//   fetchProducts()
// })
</script>
