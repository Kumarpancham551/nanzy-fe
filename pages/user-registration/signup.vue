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
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div class="login-page-outer">
        <NuxtLink class='close-btn-right' to='/home'></NuxtLink>
        <div class="login-page">
            <div class="rg-title">
                <h2>Get started absolutely free</h2>
                <p>Enter your details below</p>
            </div>
            <div class="google-sign-in">
                <MazBtn @click="handleSignUpWithGoogle" block rounded color="black">
                    <img src="/assets/google-icon.png" style="width:16px;margin-right:6px" />
                    Sign in with Google
                </MazBtn>
                <div class="or-block">
                    <p class="or-line">Or Sign in with Email</p>
                </div>
            </div>
            <div class="form-rg">
                <div class="form-item">
                    <MazInput v-model="name" placeholder="Full Name" color="black" left-icon="user" />
                    <span v-if="nameError" class="error-text">{{ nameError }}</span>
                </div>
                <div class="form-item">
                    <MazInput v-model="email" placeholder="you@example.com" color="black" left-icon="email" />
                    <span v-if="emailError" class="error-text">{{ emailError }}</span>
                    <div v-if="candidateToken || employeeToken" class='success-msg'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="13.877" height="13.877"
                            viewBox="0 0 13.877 13.877">
                            <path id="Path_340221" data-name="Path 340221"
                                d="M11.938,5a6.938,6.938,0,1,0,6.938,6.938A6.939,6.939,0,0,0,11.938,5Zm1.156,10.7a.578.578,0,0,1-.578.578H11.36a.578.578,0,0,1-.578-.578V11.36a.578.578,0,0,1,.578-.578h1.156a.578.578,0,0,1,.578.578ZM11.938,9.626a1.156,1.156,0,1,1,1.156-1.156A1.156,1.156,0,0,1,11.938,9.626Z"
                                transform="translate(-5 -5)" />
                        </svg>

                        Please use the same email to create account
                    </div>
                </div>
                <div class="form-item">
                    <MazInput v-model="password" placeholder="Password" type="password" color="black"
                        left-icon="padlock" :error="passwordError !== ''" />
                    <span v-if="passwordError" class="error-text">{{ passwordError }}</span>
                </div>
                <div class="form-sign-btn">
                    <MazBtn color="black" right-icon="arrow-right-white" @click="handleSignUp">
                        Sign up
                    </MazBtn>
                </div>
            </div>
            <p class="rg-link">
                Already have an account? <NuxtLink to="/user-registration/login">Sign in now</NuxtLink>
            </p>
        </div>
    </div>
</template>

<script>
import Cookies from 'js-cookie';
import {
    signUp,
    signUpWithGoogle
} from '~/services/authentication';
import { navigateToDashboard } from '~/services/navigation';

definePageMeta({
    layout: 'registration',
});

export default {

    data() {
        return {
            id: this.$route.query.id || "",
            name: this.$route.query.name || '',
            nameError: '',
            email: this.$route.query.email || '',
            emailError: '',
            password: '',
            passwordError: '',
            candidateToken: this.$route.query.candidateToken || '',
            employeeToken: this.$route.query.tempEmployeeToken || '',
            companyId: "",
            responseText: "",
            errorMesaage: "",
            loginSuccess: false,
            isLoading: false
        };
    },

    async mounted() {
        try {
            const token = Cookies.get("access_token");
            if (token) {
                navigateToDashboard(this.$router);
            }
        } catch (error) {
            console.error('Error navigating:', error);
        }
    },

    watch: {
        name(newVal) {
            this.validateFullName(newVal);
        },
        email(newVal) {
            this.validateEmail(newVal);
        },
        password(newVal) {
            this.validatePassword(newVal);
        }
    },

    methods: {
        async handleSignUp() {
            if (!this.email.trim() || this.emailError || !this.name.trim() || this.nameError || !this.password.trim() || this.passwordError) {
                this.loginSuccess = false
                this.errorMesaage = "Failed to Sign up!"
                this.responseText = "Please Enter all fields"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            }

            try {
                this.isLoading = true
                const { message, success } = await signUp({
                    name: this.name,
                    email: this.email,
                    password: this.password
                })
                if (success) {
                    this.loginSuccess = true
                    this.errorMesaage = "Signed Up successfully!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                } else {
                    this.loginSuccess = false
                    this.errorMesaage = "Failed to Sign up!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } catch (error) {
                console.error('Error signing up:', error);
            }
            this.isLoading = false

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
                            navigateToDashboard(this.$router)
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

        validateFullName(fullName) {
            const regex = /^[a-zA-Z\s]+$/;
            if (regex.test(fullName)) {
                this.nameError = '';
            } else {
                this.nameError = "Invalid full name, only alphabetic characters are allowed.";
            }
        },

        validateEmail(email) {
            const regex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
            if (regex.test(email)) {
                this.emailError = '';
            } else {
                this.emailError = "Please enter a valid email address.";
            }
        },

        validatePassword(password) {
            const regex = /(?=^.{6,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
            if (regex.test(password)) {
                this.passwordError = '';
            } else {
                this.passwordError = "Passwoard must use at least 6 characters, including uppercase, lowercase, digits, & special characters.";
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
