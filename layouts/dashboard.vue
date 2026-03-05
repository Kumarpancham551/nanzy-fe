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
    <div class="dash-page">
        <div class="fixed-bar">
            <div class="nav-bar">
                <!-- <div class="add">
                    <img src="/assets/menu-icons/plus.svg" alt="">
                </div> -->
                <div class="menu-icons">
                    <ul>
                        <li>
                            <NuxtLink :to="isCandidate ? '/candidate' : '/dashboard'" data-bs-toggle="tooltip"
                                data-bs-placement="right" title="Home">
                                <img src="/assets/menu-icons/home.svg" alt="">
                            </NuxtLink>
                        </li>
                        <li v-if="isOwner || isAdmin || isMaintainer">
                            <NuxtLink to="/dashboard/results" data-bs-toggle="tooltip" data-bs-placement="right"
                                title="Results">
                                <img src="/assets/menu-icons/briefcase.svg" alt="">
                            </NuxtLink>
                        </li>
                        <li v-if="isOwner || isAdmin">
                            <NuxtLink to="/dashboard/qualified" data-bs-toggle="tooltip" data-bs-placement="right"
                                title="Qualified">
                                <img src="/assets/menu-icons/users.svg" alt="">
                            </NuxtLink>
                        </li>
                        <li v-if="isOwner || isMaintainer">
                            <NuxtLink to="/dashboard/job-listing" data-bs-toggle="tooltip" data-bs-placement="right"
                                title="Job Listings">
                                <img src="/assets/menu-icons/copyPaste.svg" alt="">
                            </NuxtLink>
                        </li>
                        <li v-if="isOwner">
                            <NuxtLink to="/dashboard/team-management" data-bs-toggle="tooltip" data-bs-placement="right"
                                title="Team Management">
                                <img src="/assets/menu-icons/settings.svg" alt="">
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="user-bar">
                <div v-if="role !== 'Candidate'" class="notify" data-bs-toggle="offcanvas" href="#notify-drawer"
                    @click="handleGetJobs" role="button" aria-controls="offcanvasExample">
                    <span>{{ completedJobCount }}</span>
                    <img src="/assets/menu-icons/bell.png" alt="">
                </div>
                <div class="user-icon" data-bs-toggle="offcanvas" href="#menu-drawer" role="button"
                    @click="handleGetSubscription" aria-controls="offcanvasExample">
                    <img v-if="profilePicURL" :src="profilePicURL" alt="pfp" referrerpolicy="no-referrer" class="pfp">
                    <span v-else>{{ newUserName[0]?.toUpperCase() }}</span>
                </div>
            </div>
        </div>
        <div v-if="!subscription || !isBuisnessPlan && !isCandidate">
            <UpgradePro />
        </div>
        <div class="dash-content scrollable">
            <slot />
        </div>

        <!-- OffCanvas Notification Page -->
        <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="notify-drawer"
            aria-labelledby="offcanvasExampleLabel">
            <div class="offcanvas-header global-header">
                <h5 class="offcanvas-title" id="offcanvasExampleLabel">Notification</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body scrollable">
                <div class="off-body-inner">
                    <div class="nt-list">
                        <div v-if="jobs?.length > 0">
                            <div v-for="job in jobs" :key="job?._id" class="nt-item">
                                <div class="nt-icon-text">
                                    <div class="nt-icon">
                                        <img src="/assets/icons/shakehand-icon.png" alt="" />
                                    </div>
                                    <div class="nt-text">
                                        <p> {{ job?.title }} </p>
                                        <span> {{ job?.totalApplicants === job?.applicantLimit ? "Result is ready" :
                                            "Ongoing hiring" }} </span>
                                    </div>
                                </div>
                                <div class="nt-pogress">
                                    <div class="ntp-text">
                                        <p>{{ job?.totalApplicants }}<span>/{{ job?.applicantLimit }}</span></p>
                                    </div>
                                    <div class="ntp-loader">
                                        <div v-if="job?.totalApplicants === job?.applicantLimit" class="loader-success">
                                            <img src="/assets/icons/check-white.svg" alt="" />
                                        </div>
                                        <div v-else>
                                            <CircleProgressBar fill="#010101" emptycolor="#CECECE" size='22' border='1'
                                                borderbg='1'
                                                :percent="(job?.totalApplicants / job?.applicantLimit * 100)" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p v-else-if="jobs?.length == 0"> No job posts yet!</p>
                        <p v-else>Loading...</p>
                    </div>
                </div>
            </div>

        </div>
        <!-- End of OffCanvas Notification Page -->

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
                            <div data-bs-dismiss="offcanvas" class="mn-right">
                                <MazBtn rounded size="xs" class="btn-gradient text-black">
                                    <NuxtLink to="/pricing" class="text-black">
                                        Upgrade
                                    </NuxtLink>
                                </MazBtn>
                            </div>
                        </div>
                    </div>

                    <div class="mn-outer-block">
                        <div class="mn-flex">
                            <div class="mn-text">
                                <h4>Edit Profile</h4>
                                <span>Update the profile</span>
                            </div>
                            <div class="mn-right">
                                <MazBtn rounded color="gray" outline size="xs" data-bs-toggle="offcanvas"
                                    href="#profile-drawer" role="button" aria-controls="offcanvasExample">Edit</MazBtn>
                            </div>
                        </div>
                    </div>

                    <div v-if="subscription && subscription.paymentDetails && role === 'owner'" class="mn-outer-block">
                    <div >

                        <div class="mn-flex">
                              <div class="mn-text">
                                <h4>Subscription Details</h4>
                              </div>
                                <div class="mn-right">
                                    <MazBtn to="/pricing" rounded size="xs" class="btn-gradient text-black">Apply Coupon</MazBtn>
                                </div>
                          </div>

                        <div class="mn-text  mn-text-sub">
                            <div class="sub-det">
                                <span><b>Plan Name :</b> {{ subscription.planName ?? "Coupon Code" }}</span>
                                <span><b>Interview Usage :</b> {{ subscription.interviewLimit == 'Unlimited' ? subscription.interviewLimit  : subscription.interviewUsage + '/'+ subscription.interviewLimit }}</span>
                                <span><b>Member Usage :</b> {{ subscription.memberLimit == 'Unlimited' ? subscription.memberLimit  : subscription.memberUsage  + '/' + subscription.memberLimit }}</span>
                                <span><b>Expiry Date :</b> {{ formatDate(subscription.expiry_date) }}</span>
                                <span v-if="subscription.purchase_method === 'coupon'"><b>Coupon Code :</b> {{ subscription.couponCode }}</span>
                            </div>
                        </div>

                        
                    </div>
                    <div v-if="subscription.planName && subscription.purchase_method != 'coupon' " class="dprt-flex">
                        <NuxtLink :to="billingUrl" target="_blank" class="button-31">Manage Subscription
                        </NuxtLink>
                    </div>
                </div>
                 
                    <!-- <div v-if="role !== 'Candidate'" class="mn-outer-block">
                        <div class="mn-flex">
                            <div class="mn-text">
                                <h4>Push Notification</h4>
                                <span>Job done notification</span>
                            </div>
                            <div class="mn-right">
                                <MazSwitch name="true">
                                </MazSwitch>
                            </div>
                        </div>
                    </div> -->
                    <div class="mn-outer-block">
                        <div class="mn-widget-links">
                            <p>Company</p>
                            <ul data-bs-dismiss="offcanvas">
                                <li>
                                    <NuxtLink to="/home">Home</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/about">About Us</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/career">Career</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/contact">Contact Us</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="">Help Center</NuxtLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="mn-outer-block">
                        <div class="mn-widget-links">
                            <p>Other Links</p>
                            <ul data-bs-dismiss="offcanvas">
                                <li>
                                    <NuxtLink to="/howitwork">How it Works</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/terms">Terms & Conditions</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/faq">FAQs</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/cookies">Cookies</NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink to="/blog">Blog</NuxtLink>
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
                <MazBtn rounded color="black" data-bs-dismiss="offcanvas" size="sm" class="logout-btn"
                    @click="handleLogout">Logout</MazBtn>
            </div>
        </div>
        <!-- End of OffCanvas Menu -->

        <!-- OffCanvas Menu -->
        <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="profile-drawer"
            aria-labelledby="offcanvasExampleLabel">
            <div class="offcanvas-header global-header">
                <h5 class="offcanvas-title" id="offcanvasExampleLabel">My Profile</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body scrollable">
                <div class="off-body-inner">
                    <div class="mn-outer-block">
                        <div class="mn-flex">
                            <div class="mn-text">
                                <h4>My Profile</h4>
                                <span>Update the profile</span>
                            </div>
                        </div>
                        <div class="form-rg profile-rg">
                            <div class="form-item">
                                <MazInput v-model="newUserName" placeholder="Full Name" color="black"
                                    left-icon="user" />
                            </div>
                            <div class="form-item">
                                <MazInput v-model="email" disabled placeholder="you@example.com" color="black"
                                    left-icon="email" />
                            </div>
                            <div class="update-pass-block">
                                <p @click="showUpdatePassword = !showUpdatePassword" role="button" class="update-pass">+
                                    Update
                                    Password</p>
                                <div id="pass-drawer" v-if="showUpdatePassword" class="update-pass-outer">
                                    <div class="update-pass-inner">
                                        <div class="up-input">
                                            <input v-model="newPassword" type="password" placeholder="New Password" />
                                        </div>
                                        <div class="up-input">
                                            <input v-model="confirmNewPassword" type="password"
                                                placeholder="Confirm New Password" />
                                        </div>
                                        <div class="up-input">
                                            <MazBtn @click="handleUpdateUser" data-bs-toggle="offcanvas"
                                                href="#profile-drawer" role="button" aria-controls="offcanvasExample"
                                                color="gray">Update</MazBtn>
                                        </div>
                                    </div>
                                    <div v-if="!passMismatchError" class="lg-toast error">
                                        <img src="/icons/error.svg" alt="" />
                                        <p>Password is not matching</p>
                                    </div>
                                </div>
                            </div>
                            <div class="profile-update-btn">
                                <MazBtn @click="handleUpdateUser" color="gray" data-bs-toggle="offcanvas"
                                    href="#profile-drawer" role="button" aria-controls="offcanvasExample" outline>Update
                                </MazBtn>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class=" fl-footer fl-main-footer">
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
                <MazBtn rounded color="black" data-bs-dismiss="offcanvas" size="sm" @click="handleLogout"
                    class="logout-btn">
                    Logout
                </MazBtn>
            </div>
        </div>

        <!-- Confirm logout Modal Start -->
        <!-- <div class="modal fade sure-modal" id="warnBeforeLogoutModal" tabindex="-1"
            aria-labelledby="warnBeforeLogoutModal" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <button type="button" class="close-btn" data-bs-dismiss="modal" aria-label="Close">
                        <img src='/assets/icons/close.svg' />
                    </button>
                    <div class="modal-body">
                        <div class='animation-circle'>
                            <Vue3Lottie animationLink="/lottie-files/sure.json" />
                        </div>
                        <h2>Are you sure?</h2>
                        <p>Are you sure you want to logout?</p>
                    </div>
                    <div class="modalfooter">
                        <MazBtn @click="closeWarnModal" data-bs-dismiss="modal" color="transparent" outline size='lg'>
                            Back</MazBtn>
                        <MazBtn @click="handleLogout" color="black" size='lg'>Yes, Log Out</MazBtn>
                    </div>
                </div>
            </div>
        </div> -->
        <!-- Confirm logout Modal End -->
    </div>
</template>

<script>
import { useRuntimeConfig } from '#app';
import createAxiosInstance from '~/plugins/axios';
import { logout } from '~/services/authentication';
import { getJobs } from "~/services/jobs";
import { getSubscriptionDetails, getUpdatedSubscription } from '~/services/payment';
import { getBillingDashboardURL } from '~/services/subscription';
import { isAuthorizedUser } from '~/services/utils';

export default {
    data() {
        return {
            userId: "",
            currentUser: {},
            role: "" || null,
            email: "",
            newUserName: "",
            newPassword: "",
            profilePicURL: null,
            confirmNewPassword: "",
            showUpdatePassword: false,
            isOwner: false,
            isAdmin: false,
            isBuisnessPlan: false,
            isMaintainer: false,
            isCandidate: false,
            companyId: "",
            jobs: null,
            isLoading: false,
            priceId: "",
            couponId: "",
            sid: "",
            subscription: {},
            expiryDate: "",
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
            customerId: "",
            billingUrl: ""
        }
    },
    methods: {
        handleLogout() {
            logout();
            this.$router.push('/user-registration/login');
        },
        async handleUpdateUser() {
            this.isLoading = true
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            const axios = createAxiosInstance({ $config: config });
            try {
                const res = await axios.post(`${apiUrl}/update/user/${this.userId}`, {
                    name: this.newUserName,
                    password: this.confirmNewPassword
                });
                this.newPassword = ""
                this.confirmNewPassword = ""
                this.currentUser.name = this.newUserName
                this.currentUser.passwordHash = res?.data.updateUser.passwordHash
                localStorage.setItem('user', JSON.stringify(this.currentUser));
                this.addSuccess = true
                this.errorMesaage = "Profile Updated!"
                this.responseText = res.data?.message || ""
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)

            } catch (error) {
                console.log("error updating user: ", error)
                this.addSuccess = true
                this.errorMesaage = "Failed to update profile!"
                this.responseText = error.response?.data?.message
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
            this.isLoading = false
        },

        // openWarnModal() {
        //     const modalElement = document.getElementById('warnBeforeLogoutModal');
        //     if (modalElement) {
        //         const modalInstance = new bootstrap.Modal(modalElement);
        //         modalInstance.show();
        //     }
        // },

        closeToaster() {
            this.errorMesaage = ""
        },

        // closeWarnModal() {
        //     const modalElement = document.getElementById('warnBeforeLogoutModal');
        //     if (modalElement) {
        //         const modalInstance = new bootstrap.Modal(modalElement);
        //         modalInstance.hide();
        //     }
        //     const backdrop = document.querySelector('.modal-backdrop');
        //     if (backdrop) {
        //         backdrop.remove();
        //     }
        // },

        setRolePermissions() {
            this.isOwner = this.role === 'owner';
            this.isAdmin = this.role === 'admin';
            this.isMaintainer = this.role === 'maintainer';
            this.isCandidate = this.role === 'Candidate';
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

        async handleGetJobs() {
            this.jobs = await getJobs(this.companyId);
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
    },
    computed: {
        passMismatchError() {
            return this.newPassword === this.confirmNewPassword
        },
        completedJobCount() {
            return this.jobs?.filter(job => job.totalApplicants === job.applicantLimit).length;
        },
        billingDashboard() {
            return `https://api.nenzy.ai/api/customer/billingdashboard/${this.customerId}`
        },
    },
    async mounted() {
        this.companyId = localStorage.getItem("companyId");

        let user = localStorage.getItem('user');
        if (user) {
            user = JSON.parse(user);
            this.currentUser = user;
            this.newUserName = user.name;
            this.profilePicURL = user.profilePic
            this.email = user.email;
            this.userId = user._id;
        }

        const { isAuthorized, role } = await isAuthorizedUser(this.userId, this.$route.path);

        if (isAuthorized) {
            this.role = role;
            this.setRolePermissions();

            if (this.currentUser.role !== "Candidate") {
                await this.handleGetJobs()
            }
        } else {
            console.log("Unauthorized access");
        }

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
            this.sid = null
        }
        if (employee) {
            employee = JSON.parse(employee);
            await this.handleGetSubscription()
            this.expiryDate = this.subscription.expiry_date
            this.getBillingUrl()
        }

        // Ensure the DOM is fully updated
        this.$nextTick(() => {
            const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
            const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
                return new bootstrap.Tooltip(tooltipTriggerEl, {
                    trigger: 'hover'
                });
            });
        });

        this.isBuisnessPlan = this.subscription &&
            (this.subscription.planName === "Yearly Business Plan" ||
                this.subscription.planName === "Monthly Business Plan");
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

.pfp {
    border-radius: 5px;
}
</style>