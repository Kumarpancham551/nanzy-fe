<template>
  <transition name="toast-fade">
    <div v-if="responseText" class="my-custom-toast toast-error">
      <div @click.prevent="closeToaster" class="close-icon">
        <svg width="6" height="6" viewBox="0 0 6 6">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z"
          />
        </svg>
      </div>
      <div class="toast-inner">
        <div class="left-icon">
          <img v-if="otpVerifySuccess" src="/icons/toast/success.svg" alt="" />
          <img v-else src="/icons/toast/error.svg" alt="" />
        </div>
        <div>
          <h3>{{ errorMesaage }}</h3>
          <p>{{ responseText }}</p>
        </div>
      </div>
    </div>
  </transition>

  <div v-if="isLoading" class="fullscreen-loader">
    <client-only>
      <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </client-only>
  </div>
  <div class="login-page-outer">
    <NuxtLink class="close-btn-right" to="/home"></NuxtLink>
    <div class="email-verify-wrapper">
      <div class="email-verify-card">
        <div class="rg-title">
          <img src="../../public/assets/won-icon.png" />
          <h2>You're almost there!</h2>
          <p>
            Enter the verification code we just sent to
            <a href="#">{{ sharedUser?.email }}</a>
          </p>
        </div>
        <div class="form-item">
          <MazInput
            v-model="form.code"
            placeholder="Enter 6 digits code"
            :error="v$.code.$error"
          />
          <span v-if="v$.code.$errors[0]?.$message" class="error-text">
            Code is required
          </span>
        </div>
        <div class="form-sign-btn">
          <MazBtn color="black" @click.prevent="submit"> Continue </MazBtn>
        </div>
        <p class="rg-link">
          <NuxtLink to="#" @click.prevent="resendEmail">
            Resend email
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Vue3Lottie } from 'vue3-lottie'
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { otpVerify, otpResend } from '~/services/authentication'

// Form data
let form = reactive({
  code: '',
})
const responseText = ref('')
const errorMesaage = ref('')
const isLoading = ref(false)
const otpVerifySuccess = ref(false)
const sharedUser = useState('sharedUser')

// Vuelidate rules
const rules = {
  code: { required },
}

const v$ = useVuelidate(rules, form)

async function submit() {
  v$.value.$touch()
  if (v$.value.$invalid) {
    return
  }

  try {
    isLoading.value = true
    const { message, success } = await otpVerify({
      ...form,
      ...sharedUser.value,
    })
    if (success) {
      otpVerifySuccess.value = true
      errorMesaage.value = 'Email verified successfully!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
    } else {
      otpVerifySuccess.value = true
      errorMesaage.value = 'Failed to verify!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
    }
    isLoading.value = false
  } catch (error) {
    console.log('Email verify:', error)
  }
}

async function resendEmail() {
  try {
    isLoading.value = true
    const { message, success } = await otpResend({ ...sharedUser.value })
    if (success) {
      otpVerifySuccess.value = true
      errorMesaage.value = 'Email has been resend successfully!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
    } else {
      otpVerifySuccess.value = true
      errorMesaage.value = 'Failed to resend email!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
    }
    isLoading.value = false
  } catch (error) {
    console.log('Resend email verify:', error)
  }
}

function closeToaster() {
  responseText.value = ''
}
</script>

<style lang="scss">
.email-verify-wrapper {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.email-verify-card {
  background: #ffffff;
  border-radius: 15px;
  width: 92%;
  max-width: 395px;
  padding: 2rem 3.5rem;
  text-align: center;
  @media screen and (max-width: 767px) {
    padding: 2rem 2.5rem;
  }
  h2 {
    background: linear-gradient(103.76deg, #ff5858 -7.35%, #0a0a0a 59.03%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
    font-size: 2.8rem;
    font-weight: 400;
    line-height: 0.9;
    margin-bottom: 1.5rem;
  }
  .rg-title {
    img {
      max-width: 50px;
      margin-bottom: 1rem;
    }
    p {
      color: #010101;
      font-weight: 400;
      line-height: 1.2;
      a {
        color: #010101;
        text-decoration: underline;
      }
    }
  }
  .m-input {
    box-shadow: none;
    margin-top: 1rem;
    .m-input-wrapper {
      border-width: 0 0 1px 0 !important;
      border-color: #0a0a0a;
      border-radius: 0;
      input {
        text-align: center;
        height: 50px;
        font-size: 20px;
        &::placeholder {
          color: #cecece;
        }
        &::-moz-placeholder {
          color: #cecece;
        }
      }
    }
  }
  .form-sign-btn {
    .m-btn {
      width: 100%;
      font-weight: 400 !important;
    }
  }
  .rg-link {
    a {
      color: #696767 !important;
      text-decoration: none !important;
      font-weight: 400;
      font-size: 16px;
    }
  }
}
</style>
