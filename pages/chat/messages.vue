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
    <div class='chat-wrapper'>
        <div class='chat-left-wrapper'>
            <MazBtn @click="openWarnModal" class='back-btn' color="white" size='sm'>
                <svg class='me-1' width="4.519" height="8.653" viewBox="0 0 4.519 8.653">
                    <path id="Path_339062" data-name="Path 339062" d="M-15926.376-1134.337l-3.479,4,3.479,4"
                        transform="translate(15930.518 1134.665)" fill="none" stroke="#696767" stroke-width="1" />
                </svg>
                Back
            </MazBtn>
            <div class='about-row'>
                <h2>Your digital <span>{{ jobData?.jobId?.title }}</span> interviewer at <span>{{
                    jobData?.jobId?.uploadedBy?.name }}</span></h2>
                <ul>
                    <li>
                        <div class="cols">
                            <h1>{{ this?.interviewDetails?.data?.duration ?? 0 }}</h1>
                            <div class="right-dtls">
                                <label>MINUTES</label>
                                <p>Duration</p>
                            </div>
                        </div>
                    </li>
                    <!-- <li>
                <div class="cols">
                  <h1>{{ this?.interviewDetails?.jobId?.questions?.length ?? 0 }}</h1>
                  <div class="right-dtls">
                    <label>AVERAGE</label>
                    <p>Questions</p>
                  </div>
                </div>
              </li> -->
                    <li>
                        <div class="cols">
                            <div class="right-dtls">
                                <label>JOB TITLE</label>
                                <p>{{ jobData?.jobId?.title }}</p>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="cols">
                            <div class="right-dtls">
                                <label>COMPANY</label>
                                <p>{{ jobData?.jobId?.uploadedBy?.name }}</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div class='time-card'>
                    <div class='circle-bar'>
                        <div class="time-progress">
                            <div class="progress" :data-value="this.remainingPercentage">
                                <span class="progress-left">
                                    <span class="progress-bar"></span>
                                </span>
                                <span class="progress-right">
                                    <span class="progress-bar"></span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label>Time Left</label>
                        <h3>{{ formattedMinutes }}:{{ formattedSeconds }}</h3>
                    </div>
                </div>
                <MazBtn @click="handleSubmitInterview" class="px-4" size="md" color="black"
                    right-icon="arrow-right-white" rounded aria-controls="submitInterviewLabel">
                    Submit
                </MazBtn>
            </div>
            <div class='bottom-text'>
                © Powered <span>by Nenzy.ai</span>
            </div>
        </div>
        <div class='chat-right-wrapper'>
            <div class='close-btn' data-bs-toggle="modal" data-bs-target="#warnBeforeModal">
                <img src="/assets/icons/close.svg" alt="">
            </div>

            <!-- Close Interview Modal Start -->
            <div class="modal fade sure-modal" id="warnBeforeModal" tabindex="-1" aria-labelledby="warnBeforeModal"
                aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <button @click="closeWarnModal" type="button" class="close-btn" data-bs-dismiss="modal"
                            aria-label="Close">
                            <img src='/assets/icons/close.svg' />
                        </button>
                        <div class="modal-body">
                            <div class='animation-circle'>
                                <Vue3Lottie animationLink="/lottie-files/sure.json" />
                            </div>
                            <h2>Are you sure?</h2>
                            <p>If you switch tabs again, the interview will be automatically submitted.</p>
                        </div>
                        <div class="modalfooter">
                            <MazBtn @click="closeWarnModal" data-bs-dismiss="modal" color="transparent" outline
                                size='lg'>Back</MazBtn>
                            <MazBtn @click="endInterview" color="black" size='lg'>Yes, Cancel it</MazBtn>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Close Interview Modal End -->

            <!-- Submit Interview Modal Start -->
            <div class="modal fade sure-modal" id="submitInterview" tabindex="-1" aria-labelledby="submitInterviewLabel"
                aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <!-- <button type="button" class="close-btn" data-bs-dismiss="modal" aria-label="Close">
                            <img src='/assets/icons/close.svg' />
                        </button> -->
                        <div class="modal-body">
                            <div class='animation-circle'>
                                <Vue3Lottie animationLink="/lottie-files/cheers.json" />
                            </div>
                            <h2>Thank you!</h2>
                            <p>Your interview is complete and all the answers have been submitted!</p>
                        </div>
                        <div class="modalfooter">
                            <MazBtn @click="endInterview" color="black" size='lg' data-bs-dismiss="modal">Okay</MazBtn>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Submit Interview Modal End -->

            <div class='chatmobile-header'>
                <div class='chatmobile-header-inner'>
                    <div class='mobile-header-left'>
                        <NuxtLink to="/chat">
                            <img src="/assets/icons/arrow-left.svg" alt="">
                        </NuxtLink>
                        <div class='mobile-header-img'>
                            <img src="/assets/ai-audio.png" alt="">
                        </div>
                        <div>
                            <h4>I’m Nenzy</h4>
                            <p>Time Left <span>{{ formattedMinutes }}:{{ formattedSeconds }}</span></p>
                        </div>
                    </div>
                    <div class='mobile-header-right'>
                        <div class="time-progress">
                            <div class="progress" :data-value="this.remainingPercentage">
                                <span class="progress-left">
                                    <span class="progress-bar"></span>
                                </span>
                                <span class="progress-right">
                                    <span class="progress-bar"></span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="chatAi-sider">
                <div class="chatboatInner" ref="chatContainer">
                    <ul>
                        <li v-for="(qna, index) in questionsAndAnswers" :key="index"
                            :class="qna?.role === 'interviewer' ? 'chat-left' : 'chat-right chat-animated'">
                            <div class="chatuser-img">
                                <img v-if="qna?.role === 'interviewer'" src='public/assets/ai-audio.png'
                                    alt='ChatImage' />
                                <img v-else-if="profilePic" :src='profilePic' alt='pfp' referrerpolicy="no-referrer"
                                    class="pfp" />
                                <MazAvatar v-else :caption="userName" size="0.7rem" />
                            </div>
                            <div class="chatlist">
                                <div class="message-box">
                                    {{ qna?.text }}
                                </div>
                            </div>
                            <small class='time-row'>{{ new Date().toLocaleString('en-US', {
                                hour: 'numeric', hour12: true,
                                minute: 'numeric'
                            }) }}</small>
                        </li>
                        <li class='end-divider' v-if="this.interviewEnded">
                            <hr />
                            <div class='end-text'>INTERVIEW END</div>
                        </li>
                    </ul>
                </div>
                <div class="message-bottom">
                    <div class="messagebottom-left">
                        <MazBtn size="sm" color="transpar
                        ent" outline rounded class='plus-icon' data-bs-custom-class="chatattach-tooltip"
                            data-bs-toggle="tooltip" data-bs-placement="top" title='<div class="text-start">
                        <div class="attach-btn"><img src="\icons\file.svg" alt=""> Files</div>
                        <div class="attach-btn"><img src="\icons\image.svg" alt=""> Image </div>
                        <div class="attach-btn"><img src="\icons\video.svg" alt=""> Video</div>
                    </div>' data-bs-html="true">
                            <img src='/assets/plus.svg' alt='' />
                        </MazBtn>
                        <div class='ver-line'></div>
                        <input placeholder='Enter here..' v-model="this.currentAnswer" id="chat-input"
                            @keydown.enter="addCurrentAnswer"
                            :disabled="disableUserInput || interviewEnded || interviewEndedDueToTimeOut" />
                    </div>
                    <div class="messagebottom-right">
                        <MazBtn class='chat-submit-btn' size="sm" color="black" @click="addCurrentAnswer"
                            :disabled="this?.interviewDetails?.jobId?.questions?.length === this?.answersList?.length || this?.currentAnswer === ''">
                            <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M9.09702 4.5203C9.09702 4.40742 9.07453 4.29566 9.03087 4.19155C8.9873 4.08768 8.92353 3.9935 8.84325 3.9145L5.15072 0.245945L5.14918 0.244447C4.98871 0.0877316 4.77331 0 4.54901 0C4.32472 0 4.1093 0.0877229 3.94883 0.24444L0.253711 3.91456C0.173464 3.99355 0.10971 4.0877 0.0661554 4.19155C0.0224991 4.29564 0 4.4074 0 4.5203C0 4.63321 0.0224991 4.74496 0.0661554 4.84905C0.109817 4.95316 0.173779 5.04752 0.254306 5.12664L0.255845 5.12814C0.417854 5.28459 0.634275 5.37204 0.859505 5.37204C1.08473 5.37204 1.30118 5.28462 1.46319 5.12816L3.69351 2.90793V14.6293L3.69352 14.6309C3.695 14.8583 3.78627 15.0759 3.94747 15.2363C4.10866 15.3967 4.32709 15.4869 4.55449 15.4873C4.66707 15.4873 4.77853 15.465 4.88241 15.4215C4.98627 15.3781 5.08049 15.3145 5.15957 15.2344C5.23865 15.1542 5.30102 15.0592 5.34307 14.9547C5.38488 14.8509 5.40577 14.7397 5.40451 14.6278V2.90666L7.64039 5.12575L7.64183 5.12716C7.80231 5.28388 8.01772 5.37161 8.24201 5.37161C8.46631 5.37161 8.68225 5.28335 8.84272 5.12664C8.92324 5.04752 8.98721 4.95316 9.03087 4.84905C9.07453 4.74495 9.09702 4.63319 9.09702 4.5203Z"
                                    fill="white" />
                            </svg>
                        </MazBtn>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
definePageMeta({
    layout: 'chat'
});

// import { Vue3Lottie } from 'vue3-lottie';
import { getInterviewDetails, sendInterviewAttendedEmail, updateInterviewStatus } from '~/services/interview';
import { greetCandidate, generateEvaluation, submitInterviewAnswers, generateInterviewQuestion } from '~/services/qna';

export default {
    data() {
        return {
            jobId: this.$route.query.jobId ?? "",
            candidateId: this.$route.query.candidateId ?? "",
            interviewDetails: {},
            jobData: {},
            answersList: [],
            questionsAndAnswers: [],
            currentAnswer: "",
            countdownMinutes: 0,
            countdownSeconds: 0,
            countdownInterval: null,
            remainingPercentage: 100,
            interviewEnded: false, // Flag to track if interview has ended
            disableUserInput: false,
            isLoading: false,
            warnCount: 0,
            userName: "",
            profilePic: null,
            errorMesaage: "",
            addSuccess: false,
            email: ""
        };
    },

    watch: {
        remainingPercentage(newValue) {
            this.updateProgressBar(newValue);
        }
    },

    async mounted() {
        if (!this.jobId || !this.candidateId) {
            this.$router.push("/")
        }
        this.isLoading = true
        this.jobId = this.$route.query.jobId ?? "";
        this.candidateId = this.$route.query.candidateId ?? "";

        this.updateProgressBar(this.remainingPercentage);

        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.forEach(tooltipTriggerEl => {
            new bootstrap.Tooltip(tooltipTriggerEl, {
                trigger: 'click'
            });
        });

        this.userName = JSON.parse(localStorage.getItem("user")).name
        this.email = JSON.parse(localStorage.getItem("user")).email
        this.profilePic = JSON.parse(localStorage.getItem("user")).profilePic

        const ended = localStorage.getItem("ended")
        if (ended) {
            this.interviewEnded = true
            this.$router.push("/candidate")
            this.isLoading = false
            localStorage.removeItem("storedCountdownState")
        }

        this.interviewDetails = await greetCandidate(this.jobId, this.candidateId);
        console.log("data", this.jobData)
        this.jobData = await getInterviewDetails(this.jobId, this.candidateId)
        if (this.jobData.rating) {
            this.$router.push("/chat/callend")
            this.errorMesaage = "Interview is already done for the candidate"
            setTimeout(() => {
                this.closeToaster()
            }, 4000)
        }
        this.questionsAndAnswers = this.interviewDetails?.data?.conversationChat;
        this.countdownMinutes = this.interviewDetails?.data?.duration ?? 0;

        const storedCountdownState = localStorage.getItem('countdownState');
        if (storedCountdownState) {
            const { minutes, seconds, startTime } = JSON.parse(storedCountdownState);
            const elapsedTime = Math.floor((new Date().getTime() - startTime) / 1000);

            let totalElapsedSeconds = (minutes * 60) + seconds - elapsedTime;
            this.countdownMinutes = Math.floor(totalElapsedSeconds / 60);
            this.countdownSeconds = totalElapsedSeconds % 60;
        }

        this.startCountdown();

        document.addEventListener("visibilitychange", this.handleVisibilityChange);
        window.addEventListener("beforeunload", this.handleBeforeUnload);
        window.addEventListener("unload", this.handlePageUnload);
        window.addEventListener("blur", this.handleWindowBlur);
        this.isLoading = false
    },

    methods: {
        startCountdown() {
            this.countdownInterval = setInterval(() => {
                if (this.countdownSeconds > 0) {
                    this.countdownSeconds--;
                } else if (this.countdownMinutes > 0) {
                    this.countdownSeconds = 59;
                    this.countdownMinutes--;
                } else if (this.interviewEndedDueToTimeOut) {
                    this.countdownSeconds = 0;
                    this.countdownMinutes = 0;
                    console.log("interview ended officially")
                    clearInterval(this.countdownInterval)
                    this.endInterview();
                }
                this.updateRemainingPercentage();
            }, 1000);
            setTimeout(() => {
                localStorage.setItem('countdownState', JSON.stringify({
                    minutes: this.countdownMinutes,
                    seconds: this.countdownSeconds,
                    startTime: new Date().getTime()
                }));
            }, 10000)
        },

        updateRemainingPercentage() {
            const totalSeconds = (this.countdownMinutes * 60) + this.countdownSeconds;
            const totalDuration = (this.interviewDetails?.data?.duration ?? 1) * 60;

            if (totalDuration > 0) {
                this.remainingPercentage = Math.floor((totalSeconds / totalDuration) * 100);
            } else {
                this.remainingPercentage = 0;
            }
        },

        updateProgressBar(value) {
            $(".progress").each(function () {
                const left = $(this).find('.progress-left .progress-bar');
                const right = $(this).find('.progress-right .progress-bar');

                if (value > 0) {
                    if (value <= 50) {
                        right.css('transform', `rotate(${percentageToDegrees(value)}deg)`);
                    } else {
                        right.css('transform', 'rotate(180deg)');
                        left.css('transform', `rotate(${percentageToDegrees(value - 50)}deg)`);
                    }
                }
            });

            function percentageToDegrees(percentage) {
                return (percentage / 100) * 360;
            }
        },

        async handleVisibilityChange() {
            if (document.hidden) {
                if (this.warnCount <= 1) {
                    this.openWarnModal()
                    this.warnCount++
                } else {
                    this.endInterview();
                    this.interviewEnded = true
                }
            }
        },

        async handleUpdateInterviewStatus() {
            console.log(this.jobData?._id, false)
            await updateInterviewStatus(this.jobData?._id, false)
        },

        async handleBeforeUnload(event) {
            event.returnValue = '';
            event.preventDefault();
            // this.interviewEnded = true
            // localStorage.setItem("ended", true)
            // clearInterval(this.countdownInterval);
        },

        handlePageUnload() {
            this.interviewEnded = true;
            localStorage.setItem("ended", "true");
            clearInterval(this.countdownInterval);
            this.closeWarnModal()
        },

        async addCurrentAnswer() {
            if (this.currentAnswer) {
                this.questionsAndAnswers.push({
                    role: 'candidate',
                    text: this.currentAnswer
                });
                this.$nextTick(() => {
                    this.scrollToBottom();
                });
                this.disableUserInput = true;
                const answer = this.currentAnswer
                this.currentAnswer = ""
                this.interviewDetails = await generateInterviewQuestion(this.jobId, this.candidateId, answer);
                this.questionsAndAnswers = this.interviewDetails?.data?.conversationChat;
                this.disableUserInput = false;
            }
            this.currentAnswer = "";
            this.$nextTick(() => {
                this.scrollToBottom();
            });
            document.getElementById("chat-input").focus();
            this.$nextTick(() => {
                this.scrollToBottom();
            });
        },

        async handleSubmitInterview() {
            this.interviewEnded = true
            await this.endInterview()
        },

        // async openSubmitInterviewModal() {
        //     const modalElement = document.getElementById('submitInterview');
        //     if (modalElement) {
        //         const modalInstance = new bootstrap.Modal(modalElement);
        //         modalInstance.show();
        //         this.interviewEnded = true
        //         localStorage.setItem("ended", true)
        //     }
        // },

        // closeSubmitInterviewModal() {
        //     const modalElement = document.getElementById('submitInterview');
        //     if (modalElement) {
        //         const modalInstance = new bootstrap.Modal(modalElement);
        //         modalInstance.hide();
        //     }
        //     const backdrop = document.querySelector('.modal-backdrop');
        //     if (backdrop) {
        //         backdrop.remove();
        //     }
        // },

        openWarnModal() {
            const modalElement = document.getElementById('warnBeforeModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.show();
            }
        },

        closeWarnModal() {
            const modalElement = document.getElementById('warnBeforeModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.hide();
            }
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
        },

        async handleWindowBlur() {
            if (!this.interviewEnded) {
                if (this.warnCount <= 1) {
                    this.openWarnModal()
                    this.warnCount++
                } else {
                    this.endInterview();
                    this.interviewEnded = true
                }
            }
        },

        async endInterview() {
            if (this.interviewEnded) {
                this.isLoading = true
                localStorage.removeItem("countdownState")
                await generateEvaluation(this.jobId, this.candidateId, this.questionsAndAnswers);
                await this.handleUpdateInterviewStatus()
                this.isLoading = false
                this.interviewEnded = true;
                this.countdownMinutes = 0;
                this.countdownSeconds = 0;
                clearInterval(this.countdownInterval);
                console.log("interview ended")
                await sendInterviewAttendedEmail(this.email, this.jobData?.jobId?.uploadedBy?.name)
                this.$router.push("/chat/callend")
            }
        },

        scrollToBottom() {
            const container = this.$refs.chatContainer;
            container.scrollTop = container.scrollHeight;
        },

        closeToaster() {
            this.errorMesaage = ""
        }
    },

    computed: {
        formattedMinutes() {
            return this.countdownMinutes.toString().padStart(2, '0');
        },
        formattedSeconds() {
            return this.countdownSeconds.toString().padStart(2, '0');
        },
        interviewEndedDueToTimeOut() {
            return this.countdownMinutes <= 0 && this.countdownSeconds <= 0
        }
    },

    beforeUnmount() {
        document.removeEventListener("visibilitychange", this.handleVisibilityChange);
        window.removeEventListener("beforeunload", this.handleBeforeUnload);
        window.removeEventListener("unload", this.handlePageUnload);
        window.removeEventListener("blur", this.handleWindowBlur);
        this.closeWarnModal()
        clearInterval(this.countdownInterval);
    },


    beforeRouteLeave(to, from, next) {
        document.removeEventListener("visibilitychange", this.handleVisibilityChange);
        window.removeEventListener("beforeunload", this.handleBeforeUnload);
        window.removeEventListener("unload", this.handlePageUnload);
        window.removeEventListener("blur", this.handleWindowBlur);
        localStorage.removeItem("countdownState")
        localStorage.removeItem("ended")
        clearInterval(this.countdownInterval);
        next();
    }
};
</script>

<style scoped>
.pfp {
    border-radius: 10px;
}
</style>