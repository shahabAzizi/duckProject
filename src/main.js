import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store/index'

// Vuelidate (Vue 2)
import Vuelidate from 'vuelidate'
Vue.use(Vuelidate)

//Supabse Plugin (Like Firebase)
import SupabasePlugin from './plugins/supabase'

Vue.use(SupabasePlugin)

// Bootstrap + BootstrapVue
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import { BootstrapVue, IconsPlugin } from 'bootstrap-vue'
Vue.use(BootstrapVue)
Vue.use(IconsPlugin)

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')