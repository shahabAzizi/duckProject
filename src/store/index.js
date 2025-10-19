import Vue from 'vue'
import Vuex from 'vuex'
import persisted from '@/plugins/vuexPersist'

Vue.use(Vuex)

const store = new Vuex.Store({
    state: {
        user: null,
        token: null,
        name: null,
    },
    getters: {
        isLoggedIn: state => !!state.user,
        user: state => state.user,
        token: state => state.token,
        name: state => state.name,
    },
    mutations: {
        setUser(state, user) {
            state.user = user
        },
        setName(state, name) {
            state.name = name
        },
        setToken(state, data) {
            state.token = data
        },
    },
    actions:{
        async login({ commit, dispatch  }, { email, password }){
            try {
                const {data, error} = await Vue.prototype.$supabase.auth.signInWithPassword({
                    email: email,
                    password: password
                })

                if (error){
                    return {success: false, message: error.message}
                }

                //Save User data & access Token
                commit("setUser", data.user)
                commit("setToken", data.session.access_token)

                await dispatch("fetchProfile")

                return {success: true, message: ""}

            }catch (err){
                return {success: false, message: err.message}
            }
        },

        async signup({  dispatch  }, { email, name, password }){
            try {
                const {data, error} = await Vue.prototype.$supabase.auth.signUp({
                    email: email,
                    password: password
                })

                if (error){
                    return {success: false, message: error.message}
                }

                await dispatch("saveName",{user_id: data.user.id, name: name})

                return {success: true, message: "You Signed up successfully!"}

            }catch (err){
                return {success: false, message: err.message}
            }
        },

        async fetchProfile({ state, commit }){
            try {
                if(!state.user) return

                const { data, error } = await Vue.prototype.$supabase
                    .from('tbl_user')
                    .select('*')
                    .eq('user_id', state.user.id)
                    .single()

                if (error){
                    return {success: false, message: error.message}
                }

                //Save User data & access Token
                commit("setName", data.name)
            }catch (err){
                console.log(err)
            }
        },

        async saveName({user_id, name}){
            try {
                const { data, error } = await Vue.prototype.$supabase
                    .from('tbl_user')
                    .insert([{ user_id: user_id, name: name }])

                if (error){
                    return {success: false, message: error.message}
                }

                console.log(data, "data")
            }catch (err){
                console.log(err)
            }
        },

        logout({commit}){
            commit("setUser",null)
            commit("setToken",null)
            commit("setName",null)
        }
    },
    plugins: [
        // Apply the persistence plugin properly
        (store) => persisted({ store }) // pass the store as expected by your plugin
    ],
})


export default store
