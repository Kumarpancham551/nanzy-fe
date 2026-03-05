<template>
    <transition name="toast-fade">
        <div v-if="responseText" class="my-custom-toast toast-error">
            <div @click="closeToaster" class='close-icon'>
                <svg width="6" height="6" viewBox="0 0 6 6">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
                </svg>
            </div>
            <div class="toast-inner">
                <div class='left-icon'>
                    <img v-if="loginSuccess" src="/icons/toast/success.svg" alt="" />
                    <img v-else src="/icons/toast/error.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMesaage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>

    <div class="login-page-outer">
        <div class="login-page">
            <div class="rg-title">
                <h2>Admin Login</h2>
                <p>Enter your details below</p>
            </div>
            <div class="form-rg">
                <div class="form-item">
                    <MazInput v-model="email" placeholder="you@example.com" color="black" left-icon="email" />
                </div>
                <div class="form-item">
                    <MazInput v-model="password" placeholder="Password" type="password" color="black"
                        left-icon="padlock" />
                </div>
                <div class="form-label d-flex justify-content-between align-items-center">
                    <MazCheckbox v-model="remember" size="mini" color="black">
                        Remember Me
                    </MazCheckbox>
                    <NuxtLink to="/user-registration/forgot-password">Forgot Password?</NuxtLink>
                </div>
                <div class="form-sign-btn">
                    <MazBtn color="black" right-icon="arrow-right-white" @click="handleSignIn">
                        Sign in
                    </MazBtn>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import {
    signIn,
    signUpWithGoogle
} from '~/services/authentication';
import { navigateToDashboard } from '~/services/navigation';

export default {
    data() {
        return {
            email: '',
            password: '',
            remember: false,
            responseText: "",
            errorMesaage: "",
            loginSuccess: false
        };
    },

    methods: {
        async handleSignIn() {
            try {
                const { success, message } = await signIn({
                    email: this.email,
                    password: this.password,
                    remember: this.remember
                })

                if (success) {
                    this.loginSuccess = true
                    this.errorMesaage = "Logged in successfully!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    navigateToDashboard(this.$router);
                } else {
                    this.loginSuccess = false
                    this.errorMesaage = "Failed to Log in!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } catch (error) {
                console.error('Error signing in admin:', error);
            }
        },

        async handleSignUpWithGoogle() {
            try {
                console.log("handleSignUpWithGoogle")
                await signUpWithGoogle(this.$nuxt)
                navigateToDashboard(this.$router);
            } catch (error) {
                console.error('Error signing up:', error.response?.data?.message);
            }
        },

        closeToaster() {
            this.responseText = ""
        }

    }
}
</script>

<style>
.rg-title {
    text-align: center;
}
</style>