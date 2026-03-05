<template>
    <div class="login-page-outer">
        <NuxtLink class='close-btn-right' to='/home'></NuxtLink>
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
        <div v-if="isLoading" class='fullscreen-loader'>
            <Vue3Lottie animationLink="/lottie-files/loader.json" />
        </div>
        <div class="login-page">
            <div class="rg-title">
                <h2>Sign in to Nenzy.ai</h2>
                <p>Enter your details below</p>
            </div>
            <div class="google-sign-in">
                <MazBtn @click="handleSignUpWithGoogle" block rounded color="black">
                    <img src="/assets/google-icon.png" />
                    Sign in with Google
                </MazBtn>
                <div class="or-block">
                    <p class="or-line">Or Sign in with Email</p>
                </div>
            </div>
            <div class="form-rg">
                <div class="form-item">
                    <MazInput v-model="email" placeholder="you@example.com" color="black" left-icon="email" />
                    <span v-if="emailError" class="error-text">{{ emailError }}</span>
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
            <UnlockProModal />
            <p class="rg-link">
                Don't have an account? <NuxtLink to="/user-registration/signup">Register now</NuxtLink>
            </p>
        </div>
    </div>
</template>

<script>
import Cookies from 'js-cookie';
import {
    signIn,
    signUpWithGoogle
} from '~/services/authentication';
import { navigateToDashboard } from '~/services/navigation';

definePageMeta({
    layout: 'registration',
});

export default {
    data() {
        return {
            email: '',
            emailError: '',
            password: '',
            remember: false,
            responseText: "",
            errorMesaage: "",
            loginSuccess: false,
            isLoading: false
        };
    },

    watch: {
        email(newVal) {
            this.validateEmail(newVal);
        },
    },

    async mounted() {
        this.isLoading = true
        try {
            const token = Cookies.get("access_token");
            if (token) {
                navigateToDashboard(this.$router);
            }
        } catch (error) {
            console.error('no token:', error);
        }
        this.isLoading = false
    },

    methods: {
        async handleSignIn() {
            if (!this.email.trim() || this.emailError || !this.password.trim()) {
                this.loginSuccess = false
                this.errorMesaage = "Failed to Sign in!"
                this.responseText = "Please Enter all fields"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            }
            try {
                this.isLoading = true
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
                    this.isLoading = false
                    this.loginSuccess = false
                    this.errorMesaage = "Failed to Log in!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
                this.isLoading = false
            } catch (error) {
                console.error('Error signing in:', error);
            }
        },

        async handleSignUpWithGoogle() {
            try {
                const { message, success } = await signUpWithGoogle(this.$nuxt)
                if (success) {
                    this.loginSuccess = true
                    this.errorMesaage = "Logged in successfully!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    const currentUser = JSON.parse(localStorage.getItem('user'));
                    if (currentUser) {
                        if (this.candidateToken) {
                            this.$router.push({
                                path: '/interview-invitation',
                                query: { token: this.candidateToken }
                            });
                        } else {
                            navigateToDashboard(this.$router);
                        }
                    }
                } else {
                    this.loginSuccess = false
                    this.errorMesaage = "Failed to Log in!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } catch (error) {
                console.error('Error signing up:', error);
            }
        },

        closeToaster() {
            this.responseText = ""
        },

        validateEmail(email) {
            const regex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
            if (regex.test(email)) {
                this.emailError = '';
            } else {
                this.emailError = "Please enter a valid email address.";
            }
        },

    }
}
</script>

<style>
.error-text {
    color: red;
    font-size: 12px;
    margin-top: 5px;
}
</style>