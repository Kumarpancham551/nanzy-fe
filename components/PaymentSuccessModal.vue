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

    <div class="modal fade coupon-modal show" id="warnBeforeModal" tabindex="-1" aria-labelledby="warnBeforeModal"
                aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <button @click="closeModal" type="button" class="close-btn" data-bs-dismiss="modal"
                            aria-label="Close" style="position: absolute; top: 0; right: 0;">
                            <img src='/assets/icons/close.svg' />
                        </button>
                        <div class="modal-body">
                    <div class="planacces-card">
                        <div class="badge">{{subscription?.planName}}</div>
                        <h1><sub>$</sub> {{ subscription?.amount ?? 0 }}</h1>
                        <p>Valid Until : {{ formatDate(expiryDate) }}</p>
                    </div>
                    <h4>Thank you!</h4>
                    <p>Thank you for subscribing! Enjoy the benefits!</p>
                    <div  class="coupon-tab">CouponNo: <span>{{subscription?.couponCode }}</span></div>
                   
                </div>
                <div class="modalfooter">
                    <MazBtn @click="goToDashboard" color="transparent" outline  class="outlined-button"> <h6>OK</h6></MazBtn> <br> <br>
                    <MazBtn @click="closeModal" color="transparent" outline class="outlined-button"> <h6>Add More Codes</h6></MazBtn> 
                </div>
                    </div>
                </div>
            </div>
</template>

<script>
import { getSubscriptionDetails, getUpdatedSubscription, sendSubscriptionMail } from "~/services/payment"

export default {
    data() {
        return {
            companyId: "",
            utm: this.$route.query.utm || "",
            sessionId: this.$route.query.session_id || "",
            priceId: "",
            couponId: "",
            expiryDate: "",
            subscription: {},
            isLoading: false,
            status: "",
            errorMesaage: "",
            addSuccess: false,
            isLoading: false,
            planName: ""
        }
    },
    async mounted() {
        this.isLoading = true
        document.addEventListener('DOMContentLoaded', function () {
            var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
            modal.show();
        });
        let employee = localStorage.getItem('companyEmployee');
        this.priceId = localStorage.getItem("priceId")
        this.couponId = localStorage.getItem("couponId")
        if (employee) {
            employee = JSON.parse(employee);
            this.companyId = employee.companyId;
            let customerId = localStorage.getItem("customerId")
            if (customerId !== "null") {
                this.subscription = await getUpdatedSubscription(customerId)
            }
            this.subscription = await getSubscriptionDetails(this.priceId, this.couponId, this.companyId, this.sessionId)
            this.expiryDate = this.subscription.expiry_date
            this.status = this.subscription.paymentDetails.planActiveStatus
            localStorage.setItem("sub", JSON.stringify(this.subscription))
            localStorage.setItem("sid", this.sessionId)
            localStorage.setItem("customerId", this.subscription.paymentDetails.customerId)
            const mailSent = localStorage.getItem("mailSent")
            if (this.subscription && !mailSent) {
                let userName = ""
                let email = ""
                const user = localStorage.getItem("user");
                if (user) {
                    const parsedUser = JSON.parse(user);
                    if (parsedUser && parsedUser._id) {
                        userName = parsedUser.name
                        email = parsedUser.email
                    }
                }
                const price = localStorage.getItem("price")
                const planName = localStorage.getItem("planName")
                this.planName = planName
                await sendSubscriptionMail(userName, Number(price), planName, this.expiryDate, email)
                localStorage.setItem("mailSent", true)
            }
        }
        this.isLoading = false
    },
    methods: {
        goToDashboard() {
            if (this.subscription.paymentDetails.planActiveStatus === "active") {
                this.$router.push({
                    name: 'dashboard',
                    query: {
                        companyName: this.companyName,
                        companySize: this.companySize
                    }
                });
            } else {
                this.addSuccess = false
                this.errorMesaage = "Please wait while the transaction gets succeeded.";
                this.responseText = "If this issue persists, please refresh the page or try again later.";
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
        },

        closeModal() {
            this.$emit("closeSuccessModal")
        },
        formatDate(dateStr) {
            const date = new Date(dateStr);
            const day = date.getUTCDate();
            const month = date.toLocaleString('en-US', { month: 'short' });
            const year = date.getFullYear()
            function getOrdinalSuffix(day) {
                if (day > 3 && day < 21) return 'th';
                switch (day % 10) {
                    case 1: return 'st';
                    case 2: return 'nd';
                    case 3: return 'rd';
                    default: return 'th';
                }
            }
            const dayWithSuffix = day + getOrdinalSuffix(day);
            return `${dayWithSuffix} ${month} ${year}`;
        },
        closeToaster() {
            this.errorMesaage = ""
        }
    },

}
</script>

<style scoped lang="scss">

.modal.show {
    display: block !important;
    background-color: rgba(0, 0, 0, 0.5);
}

.outlined-button{
    width: 50%; 
    height: 50px; 
    line-height: 50px;
    background-color: aqua;
  h6{
    margin: 0;
}
}

</style>
