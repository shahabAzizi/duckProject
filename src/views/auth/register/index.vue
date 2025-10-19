<script>
import { required, minLength, email, sameAs } from 'vuelidate/lib/validators'
import {mapActions} from "vuex";

export default {
  name: "RegPage",
  head(){
    return {
      title : "Register Page",
    }
  },
  data(){
    return{
      loading: false,
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
      errorMessage: '',
      successMessage: '',
    }
  },
  validations: {
    email: { required, email },
    name: { required, minLength: minLength(3) },
    password: { required, minLength: minLength(6) },
    confirmPassword: { required, minLength: minLength(6),sameAsPassword: sameAs('password') },
  },
  methods:{
    ...mapActions(['signup']),

    async login(){
      this.$v.$touch()

      if (this.$v.$invalid) {
        // Invalid, do not submit
        return
      }

      //clear error and success message for new request
      this.errorMessage = ''
      this.successMessage = ''

      this.loading = true

      const response = await this.signup({email: this.email,password: this.password})

      if(response.success){
        this.successMessage = response.message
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

            <b-form @submit.prevent="login">

              <h3 class="text-center">Sign Up</h3>
              <h6 class="text-center">Please fill this fields to Sign Up</h6>

              <!-- Error Messages -->
              <b-alert :show="errorMessage!=''" variant="danger">{{ errorMessage }}</b-alert>

              <!-- Success Messages -->
              <b-alert :show="successMessage!=''" variant="success">{{ successMessage }}</b-alert>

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

              <!-- Name -->
              <b-form-group label="Name">
                <b-form-input
                    v-model="$v.name.$model"
                    type="text"
                    placeholder="Enter your full name"
                    :state="!$v.name.$invalid || !$v.name.$dirty ? null : false"
                />
                <b-form-invalid-feedback v-if="$v.name.$error">
                  name must be at least 3 characters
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

              <!-- Confirm Password -->
              <b-form-group label="Confirm Password">
                <b-form-input
                    v-model="$v.confirmPassword.$model"
                    type="password"
                    placeholder="Re enter your password to confirm"
                    :state="!$v.confirmPassword.$invalid || !$v.confirmPassword.$dirty ? null : false"
                />
                <b-form-invalid-feedback v-if="$v.confirmPassword.$error">
                  Password must be at least 6 characters
                </b-form-invalid-feedback>
              </b-form-group>

              <!-- Submit Button -->
              <b-button variant="success" type="submit"  :disabled="loading || successMessage!=''" class="mt-2 w-100">

                <b-spinner
                    small
                    v-if="loading"
                    class="mr-2"
                ></b-spinner>

                <span>{{ loading ? 'Please Wait...' : 'Sign Up'}}</span>
              </b-button>

            </b-form>

            <b-card-footer class="mt-2">


              <a href="javascript:void(0);" @click="$router.push('/login')">Login Now!</a>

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