<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <UnlockProModal />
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
    <div class="steps-page">
        <NuxtLink class='close-btn-right' to='/dashboard'></NuxtLink>
        <div class="choose-option no-gap justify-content-start align-items-start">
            <!-- <h2 class="ch-title">Just few step…</h2> -->
            <div class="step-select">
                <h3 class="last-step-title">Just last step…</h3>
            </div>
            <div class="box-limit">
                <h4>Applicant Limit Cap</h4>
                <p>How many applicant can apply through this link?</p>
                <MazSwitch v-model="hasLimit" name="capLimit" color="black">
                </MazSwitch>
                <div class="fl-email-block" v-if="hasLimit">
                    <MazInput placeholder="Enter Applicant Limit" v-model="limit" type="number" min="1" />
                </div>
            </div>
            <h4>Post End Date</h4>
            <div class="box-limit-data">
                <MazPicker class="post-date fl-email-block" v-model="endDate" color="black" label="Select end date"
                    auto-close :min-date="tomorrowDate" />
            </div>
        </div>
        <!-- <Stepper /> -->
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 100%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose/candidate/step-4?jobTitle=${jobTitle}&jobLevel=${jobLevel}&sv=${hasLimit}&limit=${limit}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <NuxtLink>
                    <MazBtn @click="handleCreateJob" color="black" right-icon="arrow-right-white">Done</MazBtn>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script>
import { updateJob, createJob } from "~/services/jobs"

definePageMeta({
    layout: 'registration',
})

export default {
    data() {
        return {
            jobTitle: this.$route.query.jobTitle || "",
            jobLevel: this.$route.query.jobLevel || "",
            hasLimit: this.$route.query.sv || false,
            limit: this.$route.query.limit || 10000,
            selectedDepartment: [],
            endDate: "",
            companyId: "",
            today: new Date(),
            jobId: "",
            isLoading: false,
            questions: [],
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
        };
    },
    computed: {
        tomorrowDate() {
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        }
    },
    methods: {
        async handleCreateJob() {
            this.isLoading = true
            try {
                const { job, message, success } = await createJob(
                    {
                        title: this?.jobTitle,
                        level: this?.jobLevel,
                        questions: this.questions,
                        departments: this.selectedDepartment,
                        applicantLimit: this.limit,
                        endDate: new Date(this.endDate).toISOString(),
                        isPrivate: false,
                        invitedEmails: []
                    }, this.companyId);
                if (success) {
                    this.addSuccess = true
                    this.errorMesaage = message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    this.magicLink = job.magicLink
                    localStorage.setItem("magicLink", this.magicLink)
                    this.$router.push(`/choose/post-created?title=${this.jobTitle}`)
                    localStorage.setItem("jobId", job?._id)
                    localStorage.removeItem("d")
                    localStorage.removeItem("ql")
                } else {
                    if (message == "No active subscription found for the company.") {
                        this.openUnlockModal()
                    } else {
                        this.addSuccess = false
                        this.errorMesaage = message
                        setTimeout(() => {
                            this.closeToaster()
                        }, 4000)
                    }
                }
            } catch (error) {
                console.log(error)
            }
            this.isLoading = false
        },
        closeToaster() {
            this.errorMesaage = ""
        },
        openUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.show();
            }
        },
        closeUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.hide();
            }
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
        },
    },
    mounted() {
        this.isLoading = true
        this.companyId = localStorage.getItem("companyId")
        this.jobId = localStorage.getItem("jobId")
        this.endDate = new Date(new Date().getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const ql = localStorage.getItem("ql")
        if (ql) {
            this.questions = ql?.split(',')
        }
        const d = localStorage.getItem("d")
        if (d) {
            this.selectedDepartment = d?.split(',')
        }
        this.closeUnlockModal()
        this.isLoading = false
    }
}
</script>

<style scoped>
.fl-email-block {
    margin-top: 10px;
    margin-bottom: 10px;
}


.post-date {
    color: aliceblue;
    width: 340px;
}
</style>