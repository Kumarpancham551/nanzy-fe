<template>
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
        <h1>Do you want to Accept this Invitation?</h1>
        <div class="btns">
            <MazBtn @click="acceptRole" color="black" class="invite-ok-btn">Accept Role</MazBtn>
            <NuxtLink to="/home">
                <MazBtn color="danger" class="invite-ok-btn">Reject Role</MazBtn>
            </NuxtLink>
        </div>
    </div>
</template>

<script>
import { useRuntimeConfig } from '#app'
import { updateUser } from "~/services/utils"
import createAxiosInstance from "~/plugins/axios";
import { updateMemberUsage } from '~/services/subscription';
import { logout } from '~/services/authentication';

export default {
    data() {
        return {
            token: "",
            companyId: "",
            id: "",
            name: "",
            email: "",
            role: "",
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
            isLoggedIn: false
        }
    },
    async mounted() {
        this.token = this.$route.query.token
        this.companyId = this.$route.query.companyId
        this.email = this.$route.query.email
        localStorage.setItem("tempEmployeeToken", this.token)
        localStorage.setItem("companyId", this.companyId)

        const user = localStorage.getItem("user");
        if (user) {
            const parsedUser = JSON.parse(user);
            if (parsedUser && parsedUser._id) {
                this.userId = parsedUser._id;
                this.isLoggedIn = true;
            }
        }
        console.log(this.isLoggedIn)
    },
    methods: {
        async acceptRole() {
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            const axios = createAxiosInstance({ $config: config });

            if (this.isLoggedIn) {
                try {
                    const { message, success } = await updateMemberUsage(this.companyId, true)
                    if (success) {
                        const res = await axios.post(`${apiUrl}/accept-role`, {
                            token: this.token
                        }, { withCredentials: true });

                        if (res.data?.success) {
                            localStorage.setItem("companyEmployee", JSON.stringify(res?.data.companyEmployee))
                            localStorage.setItem("role", res?.data.companyEmployee.role)

                            this.addSuccess = true
                            this.errorMesaage = "Invitation Accepted!"
                            this.responseText = res.data?.message
                            setTimeout(() => {
                                this.closeToaster()
                            }, 4000)
                            logout()
                            this.$router.push("/user-registration/login")
                        }
                    } else {
                        this.addSuccess = false
                        this.errorMesaage = "Failed to accept Invitation!"
                        this.responseText = message
                        setTimeout(() => {
                            this.closeToaster()
                        }, 4000)
                    }
                } catch (error) {
                    console.log(error)
                    this.addSuccess = false
                    this.errorMesaage = "Failed to accept invitation!"
                    this.responseText = error.response?.data?.message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } else {
                this.$router.push({
                    path: '/user-registration/signup',
                    query: {
                        tempEmployeeToken: this.token,
                        email: this.email
                    }
                });
            }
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