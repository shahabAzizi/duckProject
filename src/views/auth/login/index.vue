<script>
import { required, minLength, email } from 'vuelidate/lib/validators'
import { mapActions } from 'vuex'

export default {
  name: "LoginPage",
  head(){
    return {
      title : "Login Page",
    }
  },
  data(){
    return{
      loading: false,
      email: '',
      password: '',
      errorMessage: '',
    }
  },
  validations: {
    email: { required, email },
    password: { required, minLength: minLength(6) }
  },
  methods:{
    ...mapActions(['login', 'fetchProfile']),

    async submit(){
      this.$v.$touch()

      if (this.$v.$invalid) {
        // Invalid, do not submit
        return
      }

      //clear error message for new request
      this.errorMessage = ''

      this.loading = true

      // const response = await this.$store.dispatch("login",{email: this.email,password: this.password})
      const response = await this.login({email: this.email,password: this.password})

      if(response.success){
        this.$router.push("/dashboard")
      }else{
        this.errorMessage = response.message
      }

      this.loading = false
    }
  }

}
</script>

<template>
  <div class="container">

    <b-row>

      <b-col sm="12" md="12" lg="12">

        <div class="w-50 center-card">

          <b-card>

            <b-form @submit.prevent="submit">

              <h3 class="text-center">Login</h3>
              <h6 class="text-center">Please fill this fields to access dashboard</h6>

              <!-- Error Messages -->
              <b-alert :show="errorMessage!=''" variant="danger">{{ errorMessage }}</b-alert>

              <!-- Email -->
              <b-form-group label="Email">
                <b-form-input
                    v-model="$v.email.$model"
                    type="email"
                    placeholder="Enter your email"
                    :state="!$v.email.$invalid || !$v.email.$dirty ? null : false"
                />
                <b-form-invalid-feedback v-if="$v.email.$error">
                  Enter a valid email
                </b-form-invalid-feedback>
              </b-form-group>


              <!-- Password -->
              <b-form-group label="Password">
                <b-form-input
                    v-model="$v.password.$model"
                    type="password"
                    placeholder="Enter your password"
                    :state="!$v.password.$invalid || !$v.password.$dirty ? null : false"
                />
                <b-form-invalid-feedback v-if="$v.password.$error">
                  Password must be at least 6 characters
                </b-form-invalid-feedback>
              </b-form-group>


              <b-button variant="success" type="submit"  :disabled="loading" class="mt-2 w-100">

                <b-spinner
                    small
                    v-if="loading"
                    class="mr-2"
                ></b-spinner>

                <span>{{ loading ? 'Please Wait...' : 'Login'}}</span>
              </b-button>

            </b-form>

            <b-card-footer class="mt-2">

              <span>not registered? </span>

              <a href="javascript:void(0);" @click="$router.push('/register')">Register Now!</a>

            </b-card-footer>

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