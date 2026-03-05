<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary nenzy-header">
        <div class="container position-relative">
            <a class="navbar-brand" href="/home">
                <img src="/assets/logo.png" alt="">
            </a>
            <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
                <ul class="navbar-nav">
                    <li>
                        <NuxtLink to='/home'>
                            Home
                        </NuxtLink>
                    </li>
                    <li v-if="role === 'owner' || !isLoggedIn">
                        <NuxtLink to='/pricing'>
                            Pricing
                        </NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to='/howitwork'>
                            How it Works
                        </NuxtLink>
                    </li>
                    <!-- <li>
                        <NuxtLink>
                            Solutions
                        </NuxtLink>
                    </li> -->
                    <li>
                        <NuxtLink @click="handleGetSubscription" class='more-link' data-bs-toggle="offcanvas"
                            href="#menu-drawer" role="button" aria-controls="offcanvasExample">
                            More
                            <svg class='ms-1' width="9" height="5" viewBox="0 0 9 5" fill="none">
                                <path
                                    d="M0.146447 0.146447C0.341709 -0.0488155 0.658291 -0.0488155 0.853553 0.146447L4.5 3.79289L8.14645 0.146447C8.34171 -0.0488155 8.65829 -0.0488155 8.85355 0.146447C9.04882 0.341709 9.04882 0.658291 8.85355 0.853553L4.85355 4.85355C4.65829 5.04882 4.34171 5.04882 4.14645 4.85355L0.146447 0.853553C-0.0488155 0.658291 -0.0488155 0.341709 0.146447 0.146447Z"
                                    fill="black" />
                            </svg>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
            <div v-if="isLoggedIn">
                <NuxtLink to="/dashboard">
                    <MazBtn size="md" color="black">
                        Dashboard
                    </MazBtn>
                </NuxtLink>
            </div>
            <div v-if="!isLoggedIn" class='right-header'>
                <NuxtLink to="/user-registration/login">
                    <MazBtn size="md" color="transparent">
                        Log in
                    </MazBtn>
                </NuxtLink>
                <NuxtLink to="/user-registration/signup">
                    <MazBtn size="md" color="black">
                        Sign Up
                    </MazBtn>
                </NuxtLink>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
                            fill="black" />
                    </svg>
                </button>
            </div>
        </div>
    </nav>
    <!-- OffCanvas Menu -->
    <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="menu-drawer"
        aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header global-header">
            <h5 class="offcanvas-title" id="offcanvasExampleLabel">Menu</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body scrollable">
            <div class="off-body-inner">
                <div v-if="role === 'owner'" class="mn-outer-block">
                    <div class="mn-flex">
                        <div class="mn-text">
                            <h4>Plans & Package</h4>
                            <span>Upgrade to Pro</span>
                        </div>
                        <div class="mn-right">
                            <MazBtn to="/pricing" rounded size="sm" class="btn-gradient">Upgrade</MazBtn>
                        </div>
                    </div>
                </div>
                <div v-if="subscription && subscription.paymentDetails && role === 'owner'" class="mn-outer-block">
                    <div class="mn-flex">
                        <div class="mn-text mn-text-sub">
                            <h4>Your Subscription Details</h4>
                            <div class="sub-det">
                                <span>Plan Name : {{ subscription.planName ?? "Coupon Code" }}</span>
                                <span>Interview Usage : {{ subscription.interviewUsage }}</span>
                                <span>Member Usage : {{ subscription.memberUsage }}</span>
                                <span>Expiry Date : {{ formatDate(subscription.expiry_date) }}</span>
                            </div>
                        </div>
                    </div>
                    <div v-if="subscription.planName" class="dprt-flex">
                        <NuxtLink :to="billingUrl" target="_blank" class="button-31">Manage Subscription
                        </NuxtLink>
                    </div>
                </div>
                <div class="mn-outer-block">
                    <div class="mn-flex">
                        <div class="mn-text">
                            <h4>Log In / Sign Up</h4>
                            <span>Update the profile</span>
                        </div>
                        <div class="mn-right">
                            <MazBtn data-bs-dismiss="offcanvas" to="/user-registration/login" rounded color="gray"
                                outline size="sm">Go</MazBtn>
                        </div>
                    </div>
                </div>
                <div class="mn-outer-block">
                    <div class="mn-widget-links">
                        <p>Company</p>
                        <ul data-bs-dismiss="offcanvas">
                            <li>
                                <NuxtLink to="/home">Home</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink>About Us</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink>Career</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="/contact">Contact Us</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink>Help Center</NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="mn-outer-block">
                    <div class="mn-widget-links">
                        <p>Other Links</p>
                        <ul data-bs-dismiss="offcanvas">
                            <li>
                                <NuxtLink to="howitwork">How it Works</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="privacy">Privacy Policy</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="terms">Terms & Conditions</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="faq">FAQs</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="cookies">Cookies</NuxtLink>
                            </li>
                            <li>
                                <NuxtLink to="https://medium.com/@nenzyy.ai" target="_blank">Blog</NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="fl-footer fl-main-footer">
            <div class="ft-social">
                <ul>
                    <li><a href="https://medium.com/@nenzyy.ai" target="_blank"><img
                                src="/assets/icons/social/medium.svg" /></a></li>
                    <li><a href="https://www.linkedin.com/company/nenzy-ai" target="_blank"><img
                                src="/assets/icons/social/linkedIn.svg" /></a></li>
                    <li><a href="https://www.instagram.com/nenzy.ai?igsh=MTZyazI0OGtrazN0bg==" target="_blank"><img
                                src="/assets/icons/social/instagram.svg" /></a></li>
                    <li><a href="https://www.facebook.com/profile.php?id=61554610506177" target="_blank"><img
                                src="/assets/icons/social/facebook.svg" /></a></li>
                    <li><a href="https://x.com/nenzy_ai" target="_blank"><img
                                src="/assets/icons/social/twitter.svg" /></a></li>
                    <li><a href="https://www.youtube.com/@Nenzy-ai" target="_blank"><img
                                src="/assets/icons/social/youtube.svg" /></a></li>
                </ul>
            </div>
        </div>
    </div>
    <!-- End of OffCanvas Menu -->
</template>

<script>
import Cookies from 'js-cookie';
import { getSubscriptionDetails, getUpdatedSubscription } from '~/services/payment';
import { getBillingDashboardURL } from '~/services/subscription';

export default {
    data() {
        return {
            isLoggedIn: true,
            priceId: "",
            couponId: "",
            subscription: {},
            expiryDate: "",
            companyId: "",
            sid: "",
            customerId: "",
            billingUrl: "",
            userId: "",
            role: ""
        }
    },
    async beforeMount() {
        const token = Cookies.get("access_token")
        if (!token) {
            this.isLoggedIn = false
        }
    },
    async mounted() {
        let employee = localStorage.getItem('companyEmployee');
        const priceId = localStorage.getItem("priceId");
        const couponId = localStorage.getItem("couponId");
        const sid = localStorage.getItem("sid")

        const parsedCouponId = couponId === "null" || couponId === null ? null : couponId;
        const parsedPriceId = priceId === "null" || priceId === null ? null : priceId;
        const parsedSid = sid === "null" || sid === null ? null : sid;

        if (parsedCouponId || parsedPriceId || sid) {
            console.log("ids", typeof parsedCouponId, parsedPriceId);
            this.couponId = parsedCouponId;
            this.priceId = parsedPriceId;
            this.sid = parsedSid
        } else {
            this.couponId = null;
            this.priceId = null;
        }
        if (employee) {
            employee = JSON.parse(employee);
            this.companyId = employee.companyId;
            this.role = employee.role
            await this.handleGetSubscription()
            this.expiryDate = this.subscription?.expiry_date || "";
            this.getBillingUrl()
        }
    },
    methods: {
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
        async handleGetSubscription() {
            if (this.role !== 'owner') {
                return
            }
            let customerId = localStorage.getItem("customerId")
            if (customerId !== "null") {
                this.subscription = await getUpdatedSubscription(customerId)
                this.customerId = this.subscription.paymentDetails.customerId
                localStorage.setItem("sub", JSON.stringify(this.subscription))
            } else {
                this.subscription = await getSubscriptionDetails(this.priceId, this.couponId, this.companyId, this.sid)
                this.customerId = this.subscription.paymentDetails.customerId
                localStorage.setItem("sub", JSON.stringify(this.subscription))
            }
        },
        async getBillingUrl() {
            if (this.subscription.planName) {
                try {
                    const url = await getBillingDashboardURL(this.customerId)
                    this.billingUrl = url
                } catch (error) {
                    console.log(error)
                }
            }
        },
    }
}
</script>

<style scoped>
.sub-det {
    display: flex;
    flex-direction: column;
}

.mn-text-sub {
    margin-bottom: 10px;
}

.button-31 {
    border: 1px solid rgb(48, 48, 48);
    background-color: #222;
    color: #fff;
    border-radius: 30px;
    box-sizing: border-box;
    cursor: pointer;
    display: inline-block;
    font-size: 14px;
    line-height: 2.5;
    font-weight: 700;
    margin: 0;
    max-width: none;
    min-height: 35px;
    min-width: 10px;
    outline: none;
    overflow: hidden;
    position: relative;
    text-align: center;
    width: 100%;
}

.button-31:hover,
.button-31:focus {
    background-color: #363636;
}
</style>