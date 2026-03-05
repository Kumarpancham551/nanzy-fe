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
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <div class="center-container">
        <h1>Do you want to Accept this Interview Invitation?</h1>
        <div class="btns">
            <MazBtn @click="acceptInterviewInvitation" color="black" class="invite-ok-btn">Accept Invitation</MazBtn>
            <NuxtLink to="/candidate">
                <MazBtn color="danger" class="invite-ok-btn">Reject Invitation</MazBtn>
            </NuxtLink>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import { useRuntimeConfig } from '#app';
import { updateInterviewUsage } from '~/services/subscription';

export default {
    data() {
        return {
            token: this.$route.query.token || "",
            companyId: this.$route.query.companyId || "",
            userId: "",
            isLoggedIn: false,
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
            isLoading: false
        }
    },
    async mounted() {
        this.isLoading = true
        localStorage.setItem("tempCandidateToken", this.token)
        localStorage.setItem("companyId", this.companyId)
        const user = localStorage.getItem("user");
        if (user) {
            const parsedUser = JSON.parse(user);
            if (parsedUser && parsedUser._id) {
                this.userId = parsedUser._id;
                this.isLoggedIn = true;
            }
        }
        if (!this.isLoggedIn) {
            this.$router.push({
                path: '/user-registration/signup',
                query: { candidateToken: this.token }
            });
        }
        this.isLoading = false
    },
    methods: {
        async acceptInterviewInvitation() {
            this.isLoading = true
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            if (this.isLoggedIn) {
                try {
                    const { message, success , isNewCompany, interviewCount} = await updateInterviewUsage(this.companyId, true)
                   if (isNewCompany && interviewCount >= 2) {
                        this.addSuccess = false
                        this.errorMesaage = "Interview Limit Exceeded"
                        this.responseText = "Trial ended. Please ask the company to subscribe"
                        setTimeout(() => {
                            this.closeToaster()
                        }, 4000)
                        this.isLoading = false
                        return
                   }

                    if ( success || isNewCompany) {
                        try {
                            const res = await axios.post(`${apiUrl}/accept-invitation`, {
                                inviteToken: this.token,
                                userId: this.userId
                            }, {
                                withCredentials: true
                            });
                            if (res.data?.success) {
                                this.addSuccess = true
                                this.errorMesaage = "Invitation Accepted!"
                                this.responseText = res.data?.message
                                setTimeout(() => {
                                    this.closeToaster()
                                }, 4000)
                                this.$router.push({
                                    path: "/candidate"
                                })
                            }
                        } catch (error) {
                            console.log("error accepting invitation:", error.response?.data?.message)
                            this.addSuccess = false
                            if(error?.response?.data?.message === "User is not a candidate"){
                                this.errorMesaage = "You are logged in with a company account "
                                this.responseText = "Please sign out and log in with a candidate account to accept and attend the interview"
                            }else{
                                this.errorMesaage = "Error accepting invitation"
                                this.responseText = error.response?.data?.message
                            }
                            setTimeout(() => {
                                this.closeToaster()
                            }, 4000)
                            this.isLoading = false

                        }
                    } else {
                            console.log("error accepting invitation:", error.response?.data?.message)
                            this.addSuccess = false

                            if(error?.response?.data?.message == "User is not a candidate"){
                                this.errorMesaage = "You are logged in with a company account "
                                this.responseText = "Please sign out and log in with a candidate account to accept and attend the interview"
                            }else{
                                this.errorMesaage = "Error Accepting Invitation"
                                this.responseText = error.response?.data?.message
                            }
                            setTimeout(() => {
                                this.closeToaster()
                            }, 4000)
                            this.isLoading = false
                    }
                } catch (error) {
                    console.error('Error updating usae:', error);
                    this.addSuccess = false
                    this.errorMesaage = "Error accepting invitation!"
                    this.responseText = "An error occurred while accepting the invitation"
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    this.isLoading = false
                }
            } else {
                this.$router.push({
                    path: '/user-registration/signup',
                    query: { candidateToken: this.token }
                });
            }
            this.isLoading = false
        },
        closeToaster() {
            this.errorMesaage = ""
        },
    }
}
</script>

<style>
.center-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.btns {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
}

.invite-ok-btn {
    margin: 0 10px;
}
</style>