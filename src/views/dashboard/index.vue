<script>
import {mapGetters,mapActions} from "vuex";
import NavBar from '@/components/NavBar.vue'
import SideBar from '@/components/SideBar.vue'

export default {
  name: "DashboardPage",
  head(){
    return {
      title : "Dashboard",
    }
  },
  components:{
    NavBar,
    SideBar
  },
  computed: {
    ...mapGetters(['isLoggedIn', 'user','name']),
  },
  methods:{
    ...mapActions(['logout']),

    exit(){
      this.logout()
      this.$router.push("/login")
    }
  }
}
</script>

<template>
  <div class="w-100">
    <NavBar/>
    <SideBar/>
    <b-container>

      <b-row>

        <b-col sm="12" md="12" lg="12">

          <b-card>

            <H4>Dear {{name}},</H4>
            <H5>Welcome to Dashboard</H5>
            <b-button variant="danger" @click="exit">
              Exit
            </b-button>
          </b-card>

        </b-col>

      </b-row>

    </b-container>
  </div>

</template>

<style scoped>

</style>