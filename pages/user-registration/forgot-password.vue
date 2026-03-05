<template>
    <div class="login-page-outer">
        <transition name="toast-fade">
            <div v-if="errorMesaage" class="my-custom-toast toast-error">
                <div @click="closeToaster" class='close-icon'>
                    <svg width="6" height="6" viewBox="0 0 6 6">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
                    </svg>
                </div>
                <div class="toast-inner">
                    <div class='left-icon'>
                        <img v-if="requestSuccess" src="/icons/toast/success.svg" alt="" />
                        <img v-else src="/icons/toast/error.svg" alt="" />
                    </div>
                    <div>
                        <h3>{{ errorMesaage }}</h3>
                        <p> {{ responseText }} </p>
                    </div>
                </div>
            </div>
        </transition>
        <div v-if="isLoading" class='fullscreen-loader'>
            <Vue3Lottie animationLink="/lottie-files/loader.json" />
        </div>
        <!-- <NuxtLink class='close-btn-right' to='/'></NuxtLink> -->
        <div class="login-page">
            <div class="rg-title">
                <h2>Forgot your password?</h2>
                <p>We’ll help you reset it and get back on track.</p>
            </div>
            <div class="form-rg">
                <div class="form-item">
                    <MazInput v-model="email" placeholder="you@example.com" color="black" left-icon="email" />
                </div>
                <div class="form-sign-btn">
                    <NuxtLink>
                        <MazBtn @click="getResetLink" color="black">
                            Reset Password
                        </MazBtn>
                    </NuxtLink>
                </div>
            </div>
            <p class="rg-link">
                <NuxtLink to="/user-registration/login">
                    <MazBtn color="transparent" class="back-btn back-btn-fogot" left-icon="arrow-left-black">Back
                    </MazBtn>
                </NuxtLink>
            </p>
        </div>
    </div>
</template>

<script>
import { getResetPasswordLink } from "~/services/authentication"
definePageMeta({
    layout: 'registration'
})
export default {
    data() {
        return {
            email: "",
            responseText: "",
            errorMesaage: "",
            requestSuccess: false,
            isLoading: false
        }
    },
    methods: {
        async getResetLink() {
            if (!this.email.trim()) {
                this.loginSuccess = false
                this.errorMesaage = "Please enter your email!"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            }
            try {
                const { message, success } = await getResetPasswordLink(this.email)
                if (success) {
                    this.requestSuccess = true
                    this.errorMesaage = "Requested!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                } else {
                    this.requestSuccess = false
                    this.errorMesaage = "Failed to request reset password link!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } catch (error) {
                console.log(error)
            }
        },
        closeToaster() {
            this.errorMesaage = ""
        }
    }
}   
</script>

<style>
.form-rg {
    margin: 50px auto 38px;
}
.back-btn-fogot {
    background: none !important;
    width: 120px;
}
</style>