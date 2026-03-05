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
                    <img v-if="resetSuccess" src="/icons/toast/success.svg" alt="" />
                    <img v-else src="/icons/toast/error.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMesaage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <div class="login-page-outer reset-page">
        <!-- <NuxtLink class='close-btn-right' to='/'></NuxtLink> -->
        <div class="login-page">
            <div class="rg-title">
                <h2>Please enter your new password</h2>
                <p>Please make sure your password has at least 8 characters</p>
            </div>
            <div class="form-rg">
                <div class="form-item">
                    <MazInput v-model="password" placeholder="Password" type="password" color="black"
                        left-icon="padlock" />
                    <span v-if="passwordError" class="error-text">{{ passwordError }}</span>
                </div>
                <div class="form-item">
                    <MazInput v-model="confirmedPassword" placeholder="Confirm Password" type="password" color="black"
                        left-icon="padlock" />
                </div>
                <div v-if="passMissMatch" class="lg-toast error">
                    <img src="/icons/error.svg" alt="" />
                    <p>Password is not matching</p>
                </div>
                <div class="form-sign-btn">
                    <MazBtn @click="resetPass" color="black">
                        Set new password
                    </MazBtn>
                </div>
            </div>
            <p class="rg-link">
                <NuxtLink to="/user-registration/login">
                    <MazBtn color="transparent" class="back-btn" left-icon="arrow-left-black">Back
                    </MazBtn>
                </NuxtLink>
            </p>
        </div>
    </div>
</template>

<script>
import { resetPassword } from "~/services/authentication"

export default {
    data() {
        return {
            token: this.$route.query.token || "",
            password: "",
            confirmedPassword: "",
            passwordError: "",
            responseText: "",
            errorMesaage: "",
            resetSuccess: false,
            isLoading: false
        }
    },
    watch: {
        password(newVal) {
            this.validatePassword(newVal);
        }
    },
    methods: {
        async resetPass() {
            if (!this.password || !this.confirmedPassword) {
                this.resetSuccess = false
                this.errorMesaage = "Failed to reset password!"
                this.responseText = "Please Enter all fields"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            }
            if (this.password !== this.confirmedPassword) {
                this.resetSuccess = false
                this.errorMesaage = "Failed to reset password!"
                this.responseText = "password doesn't match"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            }
            try {
                const { message, success } = await resetPassword(this.token, this.confirmedPassword)
                if (success) {
                    this.loginSuccess = true
                    this.errorMesaage = "Password reset successfully!"
                    this.responseText = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    this.$router.push("/user-registration/login")
                } else {
                    this.loginSuccess = false
                    this.errorMesaage = "Failed to reset password!"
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
            this.responseText = ""
        },
        validatePassword(password) {
            const regex = /(?=^.{6,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
            if (regex.test(password)) {
                this.passwordError = '';
            } else {
                this.passwordError = "Passwoard must use at least 6 characters, including uppercase, lowercase, digits, & special characters.";
            }
        },
    },
    computed: {
        passMissMatch() {
            return this.confirmedPassword && (this.password !== this.confirmedPassword)
        }
    }
}   
</script>

<style>
.form-rg {
    margin: 50px auto 38px;
}
</style>