<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div class="candidate-page">
        <div class="cdr-title">
            <div class="cdr-title-left">
                <p>{{ name }}'s</p>
                <h3>Overall Result</h3>
            </div>
            <div class="cdr-title-right">
                <div class="cdr-details">
                    <p>{{ this?.currentResult?.jobId?.title }}</p>
                    <span>Job title</span>
                </div>
                <div class="cdr-details">
                    <p>{{ formatDate(this?.currentResult?.ratingDate) }}</p>
                    <span>Date</span>
                </div>
            </div>
        </div>
        <div class="cd-rating">
            <div class="cd-rating-box">
                <h4>{{ this?.currentResult?.rating }}<span>/10</span></h4>
                <p>Rating</p>
            </div>
            <div class="jenny-view">
                <img src="/assets/chat-system.png" width="16px" alt="">
                <p>Nenzy's view</p>
            </div>
            <div class="cd-review">
                <!-- <h3>Excellent</h3> -->
                <div class="view-box">
                    <p v-html="view" class="view-text"></p>
                </div>
            </div>
        </div>
        <!-- <div class="rating-section">
            <h2>Rating</h2>
            <div class="rating-card">
                <div class='rating-card-left'>
                    <ul>
                        <li>
                            <div class='left-title'>Overall</div>
                            <div class='progress-center'>
                                <div class="progress" role="progressbar" aria-label="Overall" aria-valuenow="25"
                                    style="height: 5px" aria-valuemin="0" aria-valuemax="100">
                                    <div class="progress-bar black-bar" style="width: 55%"></div>
                                </div>
                            </div>
                            <div class='right-title'>3.5 / 5</div>
                        </li>
                        <li>
                            <div class='left-title'>Skills</div>
                            <div class='progress-center'>
                                <div class="progress" role="progressbar" aria-label="Skills" aria-valuenow="25"
                                    style="height: 5px" aria-valuemin="0" aria-valuemax="100">
                                    <div class="progress-bar blue-bar" style="width: 65%"></div>
                                </div>
                            </div>
                            <div class='right-title'>4.2 / 5</div>
                        </li>
                        <li>
                            <div class='left-title'>Enthusiasm</div>
                            <div class='progress-center'>
                                <div class="progress" role="progressbar" aria-label="Enthusiasm" aria-valuenow="25"
                                    style="height: 5px" aria-valuemin="0" aria-valuemax="100">
                                    <div class="progress-bar black-bar" style="width: 45%"></div>
                                </div>
                            </div>
                            <div class='right-title'>3.1 / 5</div>
                        </li>
                        <li>
                            <div class='left-title'>Communication</div>
                            <div class='progress-center'>
                                <div class="progress" role="progressbar" aria-label="Communication" aria-valuenow="25"
                                    style="height: 5px" aria-valuemin="0" aria-valuemax="100">
                                    <div class="progress-bar orange-bar" style="width: 35%"></div>
                                </div>
                            </div>
                            <div class='right-title'>2 .5 / 5</div>
                        </li>
                    </ul>
                </div>
                <div class='rating-card-right'>
                    <CircleProgressBar percent="65" fill='#71C4CF' border='5' borderbg='5' emptycolor="#CECECE"
                        showpercent={false} />
                </div>
            </div>
        </div> -->
        <h2 class="chat-history-title">Chat History</h2>
        <div class="cd-chat-history scrollable">
            <div v-for="(item, index) in combinedQA" :key="index" class="chat-list">
                <div class="chat-ls">
                    <div class="chat-avt">
                        <img v-if="item.type === 'question'" src="/assets/chat-system.png" alt="">
                        <div v-else>
                            <img v-if="profilePic" :src="profilePic" alt="pfp" referrerpolicy="no-referrer" class="pfp">
                            <MazAvatar v-else :caption="currentResult?.candidateId?.name" size="0.8rem"
                                rounded-size="xl" />
                        </div>
                    </div>
                    <p>{{ item.text }}</p>
                </div>
                <div class="chat-rs">
                    <span>1:30PM</span>
                    <p v-if="item.type === 'question'">Q</p>
                    <p v-if="item.type === 'answer'">A</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { getCandidateInterviews } from "~/services/candidate";
import { marked } from "marked"

definePageMeta({
    layout: 'candidateview'
})
export default {
    data() {
        return {
            candidateId: "",
            currentResult: {},
            jobId: this.$route.query.jobId ?? "",
            view: "",
            isLoading: false,
            name: "",
            profilePic: null
        }
    },

    async mounted() {
        this.isLoading = true
        const user = JSON.parse(localStorage.getItem("user"))
        if (user) {
            this.candidateId = user._id
            this.name = user.name
        }
        const interviews = await getCandidateInterviews(this.candidateId)
        this.currentResult = interviews?.filter((result) => result?.jobId._id === this.jobId)[0]
        const mview = this.currentResult?.view
        this.view = marked(mview)
        this.profilePic = JSON.parse(localStorage.getItem('user')).profilePic
        this.isLoading = false
    },

    computed: {
        combinedQA() {
            const questions = [];
            const answers = [];
            this?.currentResult?.conversationChat?.map(convo => {
                if (convo.role === "interviewer") {
                    questions.push(convo.text)
                } else {
                    answers.push(convo.text)
                }
            })

            const combined = [];

            const maxLength = Math.max(questions.length, answers.length);

            for (let i = 0; i < maxLength; i++) {
                if (i < questions.length) {
                    combined.push({ type: 'question', text: questions[i] });
                }
                if (i < answers.length) {
                    combined.push({ type: 'answer', text: answers[i] });
                }
            }

            return combined;
        }
    },

    methods: {
        formatDate(dateStr) {
            const date = new Date(dateStr);
            const day = date.getUTCDate();
            const month = date.toLocaleString('en-US', { month: 'short' });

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
            return `${dayWithSuffix} ${month}`;
        },
    }
}
</script>

<style scoped>
.view-box {
    margin-top: 15px;
    display: flex;
    width: 100%;
}

.view-text {
    flex-grow: 1;
    box-sizing: border-box;
}
</style>