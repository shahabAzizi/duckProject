import createPersistedState from 'vuex-persistedstate'

export default ({ store }) => {
    // Create persisted state plugin
    createPersistedState({
        key: 'my-vue2-app',   // customize the storage key
        storage: window.localStorage,  // can switch to sessionStorage if needed
        // You can also use paths: [] to restrict persisted modules
    })(store)
}