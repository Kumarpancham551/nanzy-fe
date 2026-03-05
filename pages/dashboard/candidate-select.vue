<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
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
                    <img v-if="addSuccess" src="/icons/toast/success.svg" alt="" />
                    <img v-else src="/icons/toast/error.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMesaage }}</h3>
                </div>
            </div>
        </div>
    </transition>
    <div class="candidate-page candidate-page-select">
        <NuxtLink class='close-btn-right' to='/'></NuxtLink>
        <div class="cdp-title">
            <h1>Notify Candidate</h1>
            <p>This is the user-friendly typeface that is used<br /> in different notable places.</p>
        </div>
        <div class="cdp-message">
            <div class="cdp-msg-title">
                <h3>Do you want to share personalised message ?</h3>
                <span>Optional</span>
            </div>
            <MazTextarea v-model="value" name="comment" id="comment" placeholder="Enter your Message" />
        </div>
        <div class="cdp-ct-title">
            <h3>Contact for further process</h3>
            <div class="cdp-ct-email">
                <div class="e-box">
                    <div class="e-icon">
                        <img src="/icons/mail.svg" alt="">
                    </div>
                    <p v-if="email" class="e-text">{{ email }}</p>
                    <p v-else>loading...</p>
                </div>
            </div>
        </div>
    </div>
    <div class="notify-navigation-fixed">
        <div class="btn-group">
            <NuxtLink to="/dashboard">
                <MazBtn color="transparent">No I’m done</MazBtn>
            </NuxtLink>
            <NuxtLink to="/dashboard/results">
                <MazBtn color="black" @click="handleSendMessage" right-icon="arrow-right-white">Notify Candidate
                </MazBtn>
            </NuxtLink>
        </div>
    </div>
</template>

<script>
import { notifyCandidate } from "~/services/candidate"
import { getCompanyDetails } from "~/services/utils"

definePageMeta({
    layout: 'candidate-select'
})

export default {
    data() {
        return {
            email: "",
            name: "",
            value: "",
            title: "",
            companyName: "",
            errorMesaage: "",
            addSuccess: false,
            isLoading: false
        }
    },
    async mounted() {
        this.isLoading = true
        this.name = decodeURIComponent(this.$route.query.name)
        this.email = decodeURIComponent(this.$route.query.email)
        this.title = decodeURIComponent(this.$route.query.title)
        const companyId = localStorage.getItem("companyId")
        this.companyName = await getCompanyDetails(companyId)
        this.isLoading = false
    },
    methods: {
        async handleSendMessage() {
            const content = this.value || `Congratulations! ${this.name}, We are thrilled to inform you that you have been selected for the position of ${this.title} at ${this.companyName}`
            const { message, success } = await notifyCandidate(this.email, content, this.title, this.companyName, true)
            if (success) {
                console.log(message, success, content)
                this.errorMesaage = message
                this.addSuccess = true
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            } else {
                this.errorMesaage = message
                this.addSuccess = false
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
        },
        closeToaster() {
            this.errorMesaage = ""
        },
    }
}
</script>
