<template>
    <div class="steps-page">
        <div class="choose-option">
            <h2 class="ch-title">Just a few steps…</h2>
            <div class="step-select">
                <h3>What’s your company name?</h3>
                <div class="chs-input">
                    <MazInput placeholder="Eg, Lovingfy" v-model="companyName" />
                    <span class="error-text">{{ nameError }}</span>
                    <NuxtLink :to="`/choose/company/step-2?companyName=${username}`">
                        <p class="text-underline">I'm an individual</p>
                    </NuxtLink>
                </div>
            </div>
        </div>
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 33%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose?userType=${userType}&companyName=${companyName}&companySize=${companySize}&depts=${selectedDepartment}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <NuxtLink v-if="companyName">
                    <MazBtn @click="proceed" color="black" right-icon="arrow-right-white">Next</MazBtn>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script>
import axios from "axios"
import Cookies from 'js-cookie';

definePageMeta({
    layout: 'registration',
})

export default {
    data() {
        return {
            userType: this.$route.query.userType || "",
            companyName: this.$route.query.companyName || "",
            companySize: this.$route.query.companySize || "",
            selectedDepartment: this.$route.query.depts || [],
            username: "",
            nameError: ""
        }
    },
    methods: {
        async proceed() {
            try {
                const config = useRuntimeConfig();
                const apiUrl = config?.public?.apiUrl;

                const res = await axios.post(`${apiUrl}/check-company-availability`, {
                    name: this.companyName
                }, {
                    withCredentials: true
                });
                if (res?.data.success) {
                    this.$router.push({
                        path: "/choose/company/step-2",
                        query: {
                            companyName: this.companyName,
                            userType: this.userType,
                            companySize: this.companySize,
                            depts: this.selectedDepartment
                        }
                    })
                }
            } catch (error) {
                console.log(error)
                if (error.response) {
                    this.nameError = error.response.data.message || 'An unknown error occurred.';
                }
            }
        }
    },
    mounted() {
        const token = Cookies.get('access_token');
        if (!token) {
            window.location.replace("/user-registration/login")
        }
        const isCompanyCreated = localStorage.getItem("isCompanyCreated")
        if (isCompanyCreated) {
            this.$router.push("/dashboard")
        }
        this.username = JSON.parse(localStorage.getItem('user')).name;
    }
}

</script>
<style scoped>
.error-text {
    color: red;
    font-size: 14px;
    margin-top: 5px;
}
</style>