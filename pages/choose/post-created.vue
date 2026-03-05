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
                    <img src="/icons/toast/success.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMesaage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <div class="steps-page">
        <NuxtLink class='close-btn-right' to='/dashboard/job-listing'></NuxtLink>
        <div class="choose-option">
            <div class="step-select">
                <div class="flex-select-title">
                    <div>
                        <h3>Share with candidates</h3>
                        <p>Share this with candidates via email or make the link<br /> public for anyone to participate
                            in
                            the interview.</p>
                    </div>
                    <div class="make-public">
                        <label>Public</label>
                        <MazSwitch v-model="isPublic" name="capLimit">
                        </MazSwitch>
                    </div>
                </div>
                <strong>Press Enter ⏎ after you've entered your email</strong>
                <div class="invite-block">
                    <div class="invite-input">
                        <h4>Invite</h4>
                        <MazInput :required="!isPublic" v-model="currentEmail"
                            placeholder="Press Enter ⏎ after you've entered your email." left-icon="mail"
                            @keyup.enter="addEmail" />
                        <p class="error-text" v-if="emailError"> {{ emailError }} </p>
                    </div>
                    <div class="email-suggest">
                        <span class="badge active" v-for="(email, index) in invitedEmails" :key="index"
                            @click="removeEmail(index)">{{ email }}</span>
                    </div>
                </div>
                <MazBtn @click="handlePublish" class="publish" color="black"> Invite </MazBtn>
                <div v-if="isPublic" class="public-block">
                    <div class="public-input">
                        <h4>Magic Public Link</h4>
                        <div class="d-flex magic-input">
                            <MazInput v-model="magicLink" />
                            <MazBtn class="copy-link-btn" @click="copyTextToClipboard(magicLink)" color="white">Copy
                                Link
                            </MazBtn>
                        </div>
                        <p>Share this link on LinkedIn or other platforms for candidate interviews.</p>
                    </div>
                    <div class="social-sharing">
                        <h4>Share on:</h4>
                        <ul class="social-ul">
                            <li>
                                <NuxtLink @click="shareOnLinkedIn">
                                    <img src="/icons/linkedIn.svg" alt="">
                                </NuxtLink>
                            </li>
                            <li>
                                <NuxtLink @click="shareOnFacebook">
                                    <img src="/icons/facebook.svg" alt="">
                                </NuxtLink>
                            </li>
                            <li>
                                <NuxtLink @click="shareOnTwitter">
                                    <img src="/icons/twitter.svg" alt="">
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import { inviteCandidate } from "~/services/candidate"

definePageMeta({
    layout: 'post-created',
})

export default {
    data() {
        return {
            isPublic: false,
            currentEmail: "",
            emailError: "",
            companyId: "",
            jobId: "",
            magicLink: "",
            invitedEmails: [],
            responseText: "",
            errorMesaage: "",
            loginSuccess: false,
            isLoading: false,
            jobTitle: this.$route.query.title || ""
        }
    },
    watch: {
        currentEmail(newVal) {
            this.validateEmail(newVal)
        },
    },
    computed: {
        canPublish() {
            return this.isPublic || this.invitedEmails.length > 0;
        }
    },
    methods: {
        addEmail() {
            if (this.currentEmail.trim() !== "") {
                this.invitedEmails.push(this.currentEmail.trim());
                this.currentEmail = "";
                this.emailError = ""
            }
        },
        removeEmail(index) {
            this.invitedEmails.splice(index, 1);
            if (this.invitedEmails.length === 0) {
                this.emailError = "Please enter atleast one email to invite."
            }
        },
        validateEmail(email) {
            const regex = /^(|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,})$/;
            if (regex.test(email)) {
                this.emailError = '';
            } else {
                this.emailError = "Please enter a valid email address.";
            }
        },
        async handlePublish() {
            if (this.canPublish) {
                await inviteCandidate({
                    candidateEmails: this.invitedEmails,
                    companyId: this.companyId,
                    jobId: this.jobId
                })
                console.log("ok")
                this.$router.push("/dashboard")
            } else {
                this.emailError = "Please enter atleast one email to invite."
                return
            }
        },
        copyTextToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                this.errorMesaage = "Link Copied to clipboard"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        },
        closeToaster() {
            this.errorMesaage = ""
        },
        shareOnFacebook() {
            const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${this.magicLink}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        },
        shareOnTwitter() {
            const text = encodeURIComponent(`🚀 We're Hiring: ${this.jobTitle} \n Hello! We're looking for talented ${this.jobTitle} to join our team. Ready for your next challenge? Nenzy, our AI-powered interviewer, will conduct a live interview.\n\n🔗 Interview now: `);
            const shareUrl = `https://twitter.com/intent/tweet?url=${this.magicLink}&text=${text}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        },
        shareOnLinkedIn() {
            const text = encodeURIComponent(`🚀 We're Hiring: ${this.jobTitle} \n Hello! We're looking for talented ${this.jobTitle} to join our team. Ready for your next challenge? Nenzy, our AI-powered interviewer, will conduct a live interview.\n\n🔗 Interview now: `);
            const shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${this.magicLink}&text=${text}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    },
    mounted() {
        this.companyId = localStorage.getItem("companyId")
        this.jobId = localStorage.getItem("jobId")
        this.magicLink = localStorage.getItem("magicLink")
        this.magicLink = `${this.magicLink}&companyId=${this.companyId}`
    }
}
</script>

<style scoped>
.error-text {
    color: red;
    font-size: 13px;
    margin-top: 5px;
}

.publish {
    margin-top: 10px;
}

.email-suggest {
    margin-bottom: 10px;
}
</style>