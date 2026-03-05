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
    <Header />
    <section class="planheader-section">
        <div class="container">
          
         

            <div>
                <div class="mn-flex">
                    <div style="margin-top: 2.3rem;" class=" heading-row" data-aos="fade-up" data-aos-duration="900">
                        <label>Professional Plans</label>
                        <h2 class="heading">Choose the <div>best plan for you.</div>
                        </h2>
                    </div>

                <div  class="-mt-4 plan-header-right" data-aos="fade-up" data-aos-duration="1000">
                    <div class='coupon-input-wrape'>
                        <div class='coupon-input'>
                            <MazInput v-model="couponCode" label="Coupon Code"  />
                            <MazBtn @click="handleApplyCoupon" color='black'>Apply</MazBtn>
                        </div>
                    </div>

                  <div class='coupon-input-wrape'>
                        <div class='switch-plan'>
                            <label class='label-text'>Monthly</label>
                            <MazSwitch :model-value="toggleYearlyPlan"
                                @update:model-value="(switchValue) => toggleYearlyPlan = switchValue" name="capLimit">
                            </MazSwitch>
                            <label class='label-text'>Yearly</label>
                            <span class='save-tag'>25% save</span>
                        </div>
                    </div>
                </div>
                </div>
             
                <div class="row">
                    <div class="col-sm-12" data-aos="fade-in" data-aos-duration="1100">
                        <div class='plan-list'>
                            <div v-for=" (plan, index) in displayedPlans"
                                :class="['plan-card', { 'center-card': index % 2 !== 0 }]">
                                <div class="card-upper">
                                    <h2>{{ plan?.planName }} <br /> Member</h2>
                                </div>
                                <div class='center-row'>
                                    <h1 class='price-tag'>{{ plan?.price }} <div class="sub-text">
                                            <div>$</div>
                                            <div>/ {{ plan?.planMonths }} Month</div>
                                        </div>
                                    </h1>
                                    <ul>
                                        <li v-for="(feat, index) in plan.features">{{ feat }}</li>
                                    </ul>
                                </div>
                                <MazBtn :class="[{ 'highlight-border': isSelectedPlan(plan.planName) }]"
                                    @click="redirectToCheckout(plan?.priceId, plan?.price, plan?.planName)"
                                    color="transparent" outline>{{
                                        isSelectedPlan(plan.planName) ? 'Active Plan' : canMakePurchase }}</MazBtn>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <PaymentSuccessModal v-if="showPaymentSuccessModal" @closeSuccessModal="closeModal" />
    <FaqSection />
    <ClientSays />
    <ClientsSection />
    <Footer />
</template>

<script>
import MazCarousel from 'maz-ui/components/MazCarousel'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Cookies from 'js-cookie';
import { applyCouponCode, createCheckOutSession, getPlanDetails } from "~/services/payment"

definePageMeta({
  title: 'Nenzy.ai - Pricing for AI-Powered Interviews',
  meta: [
    {
      name: 'keywords',
      content: 'AI interview pricing, AI hiring solution cost, Virtual hiring pricing, AI-powered interview pricing, Interview platform subscription'
    },
    {
      name: 'description',
      content: 'Explore Nenzy.ai\'s affordable pricing plans for AI-powered interviews with real candidates. Choose the right plan for your business to streamline and automate your hiring process.'
    }
  ]
})

export default {
    data() {
        return {
            couponCode: "",
            couponError: false,
            couponMessage: "",
            elements: null,
            card: null,
            plans: [],
            yearlyPlans: [],
            monthlyPlans: [],
            canMakePurchase: "Sign Up for free",
            isLoggedIn: false,
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
            companyName: this.$route.query.companyName,
            companySize: this.$route.query.companySize,
            toggleYearlyPlan: false,
            isLoading: false,
            showPaymentSuccessModal:false
        }
    },
    computed: {
        displayedPlans() {
            return this.toggleYearlyPlan ? this.yearlyPlans : this.monthlyPlans;
        }
    },
    async mounted() {
        this.isLoading = true
        const token = Cookies.get('access_token');
        if (token) {
            this.isLoggedIn = true
            this.canMakePurchase = "Purchase Plan"
        }
        if (localStorage.getItem("companyEmployee")) {
            const role = JSON.parse(localStorage.getItem("companyEmployee")).role;
            this.role = role
            if (role && role !== 'owner') {
                this.$router.push("/home")
            }
        }
        AOS.init()
        this.plans = await getPlanDetails()
        this.monthlyPlans = this.plans.filter(plan => plan.planMonths === 1);
        this.yearlyPlans = this.plans.filter(plan => plan.planMonths === 12);
        this.isLoading = false
    },
    methods: {

        closeModal() {
            this.showPaymentSuccessModal = false
        },
        isSelectedPlan(planName) {
            let plan = localStorage.getItem("sub")
            if (plan) {
                plan = JSON.parse(plan)
                return plan.planName === planName
            }
        },
        async handleApplyCoupon() {
            if (!this.isLoggedIn) {
                this.$router.push("/user-registration/signup")
                return
            }
            const { subscription, message, success } = await applyCouponCode(this.couponCode)
            if (success) {
                this.addSuccess = true
                this.errorMesaage = message
                this.responseText = "Coupon Applied!"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                const couponId = subscription?.couponId
                const expiryDate = subscription?.expiry_date
                localStorage.setItem("couponId", couponId)
                localStorage.setItem("expD", expiryDate)
                localStorage.setItem("sub", JSON.stringify(subscription))
                console.log("sub det: ", subscription)
                this.couponCode = ""
                // window.location.replace(`/payment-success?utm=${"coupon"}`)
                this.showPaymentSuccessModal = true
                // this.$router.push({
                //     name: 'payment-success',
                //     query: {
                //         utm: "coupon",
                //         companyName: this.companyName,
                //         companySize: this.companySize
                //     }
                // });
            } else {
                this.errorMesaage = message
                this.responseText = "Failed to Apply coupon!"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
        },
        async redirectToCheckout(priceId, price, planName) {
            if (this.isLoggedIn) {
                localStorage.setItem("price", price)
                localStorage.setItem("planName", planName)
                const { success, message, url } = await createCheckOutSession(priceId)
                localStorage.setItem("priceId", priceId)
                if (success) {
                    window.location.replace(url)
                } else {
                    this.errorMesaage = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            } else {
                this.$router.push({
                    path: '/user-registration/login',
                    query: {
                        utm: "subscription",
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

<style scoped>
.highlight-border {
    color: rgb(155, 155, 155);
}
</style>