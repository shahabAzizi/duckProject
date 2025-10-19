export function authMiddleware(store, next) {
    console.log("Auth","Auth")
    if (!store.state.token) {
        return next('/login')
    }
    next()
}