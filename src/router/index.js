import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/views/index.vue'
import store from '@/store'
import Login from '@/views/auth/login/index.vue'
import Register from '@/views/auth/register/index.vue'
import Dashboard from '@/views/dashboard/index.vue'

Vue.use(Router)

const router = new Router({
    mode: 'history', // or 'hash' if you prefer
    routes: [
        { path: '/', name: 'home', component: Home },
        { path: '/login', name: 'login', component: Login },
        { path: '/register', name: 'register', component: Register },
        { path: '/dashboard', name: 'dashboard', component: Dashboard, meta: {requiresAuth: true }}
    ]
})

// 🌐 Middleware golbal
router.beforeEach((to, from, next) => {
    const isAuthenticated = store.getters.isLoggedIn

    if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {

            next('/login')
            return
    }else if ((to.path === '/login' || to.path === '/register') && isAuthenticated) {

        next('/dashboard')
        return
    }

    next()
})

export default router;