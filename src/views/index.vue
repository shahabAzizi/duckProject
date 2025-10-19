<script>
import {mapGetters} from "vuex";

export default {
  name: "HomePage",
  head(){
    return {
      title : "Home Page",
    }
  },
  computed: {
    ...mapGetters(['isLoggedIn', 'user','name']),
  },
  data(){
    return{
      logo: require('@/assets/logo.png')
    }
  },
  methods:{

  }

}
</script>

<template>
  <div class="container">

    <b-row>

      <b-col sm="12" md="12" lg="12">

        <div class="w-50 center-card">

          <b-card>

            <div class="text-center"><img :src="logo"/></div>

            <h3 class="text-center">Welcome to Home Page!</h3>
            <template v-if="isLoggedIn">
              <div  class="text-center">
                <h6 class="text-center">
                  {{name}} to see your dashboard click

                  <a href="/dashboard"> Here </a>
                </h6>
              </div>
            </template>

            <template v-else>
              <div class="text-center">
                <h6 class="text-center">
                  click on button below to login
                </h6>

                <b-button variant="primary"  @click="$router.push('/login')">
                  Login
                </b-button>
              </div>
            </template>

          </b-card>

        </div>

      </b-col>

    </b-row>

  </div>
</template>

<style scoped>
.center-card{
  margin-left: auto;
  margin-right: auto;
  margin-top:40px;
}
</style>