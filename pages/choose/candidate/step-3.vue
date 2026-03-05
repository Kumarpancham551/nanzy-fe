<template>
    <div class="steps-page">
        <NuxtLink class='close-btn-right' to='/dashboard'></NuxtLink>
        <div class="choose-option justify-content-start">
            <div class="step-select">
                <div class="chs-avatar">
                    <img src="/assets/avatar-question.png" alt="" />
                </div>
                <h3>Don’t worry about the questions.<br /> I’ll ask the best ones using my intelligence.</h3>
                <h4 class="add-qst-title">But still if you want to ask specific question please add</h4>
                <div class="add-qst" @click="addQuestion(questionsList?.length)">
                    <div class="add-qst-icon">
                        <img src="/assets/icons/plus.svg" alt="" />
                    </div>
                    <p>Any specific question <span>(Optional)</span></p>
                </div>
                <div class="add-qst-input">
                    <div v-for="(question, index) in questionsList" :key="index" class="qst-form-item">
                        <div class="q-box">Q</div>
                        <MazInput v-model="questionsList[index]" color="black" class="q-input"
                            :disabled="showInput[index]" />
                        <div class="delete-icon" @click="deleteQuestion(index)">
                            <img src="/assets/icons/delete-icon.svg" alt="Delete" />
                        </div>
                    </div>
                    <div class="qst-form-item">
                        <div class="q-box">Q</div>
                        <MazInput v-model="currentQuestion" @keydown.enter="addQuestion"
                            placeholder="Type your question here..." color="black" class="q-input"
                            :disabled="showInput[index]" />
                    </div>
                </div>
            </div>
        </div>
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 60%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose/candidate/step-2?jobTitle=${jobTitle}&jobLevel=${jobLevel}&sv=${hasLimit}&limit=${limit}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <MazBtn @click="goToNextStep" color="black" right-icon="arrow-right-white">Next</MazBtn>
            </div>
        </div>
    </div>
</template>

<script>

definePageMeta({
    layout: 'registration',
})

export default {
    data() {
        return {
            selectedDepartment: [],
            questionsList: [],
            currentQuestion: "",
            showInput: [false],
            companyId: "",
            jobTitle: this.$route.query.jobTitle || "",
            jobLevel: this.$route.query.jobLevel || "",
            jobId: this.$route.query.createdJobId || "",
            jobTitle: this.$route.query.jobTitle || "",
            jobLevel: this.$route.query.jobLevel || "",
            hasLimit: this.$route.query.sv || false,
            limit: this.$route.query.limit || 10000,
        }
    },

    methods: {
        addQuestion(toDisableIndex) {
            if (this.currentQuestion.trim() !== "") {
                this.questionsList.push(this.currentQuestion.trim());
                this.currentQuestion = "";
                this.showInput[toDisableIndex] = true;
                this.showInput?.push(false);
                localStorage.setItem("ql", this.questionsList)
            }
        },
        deleteQuestion(index) {
            this.questionsList.splice(index, 1);
            this.showInput.splice(index, 1);
            localStorage.setItem("ql", this.questionsList)
        },
        prepareNextStep() {
            if (this.currentQuestion.trim() !== "") {
                this.questionsList.push(this.currentQuestion.trim());
                localStorage.setItem("ql", this.questionsList)
                this.currentQuestion = "";
            }
        },
        goToNextStep() {
            this.prepareNextStep();
            this.$router.push(this.nextStepUrl);
        }
    },

    computed: {
        nextStepUrl() {
            const questionsParam = encodeURIComponent(this.questionsList.join(','));
            return `/choose/candidate/step-4?jobTitle=${this.jobTitle}&jobLevel=${this.jobLevel}&sv=${this.hasLimit}&limit=${this.limit}`;
        },
    },

    async mounted() {
        this.companyId = localStorage.getItem("companyId")
        this.showInput = Array(this.questionsList.length).fill(false)
        localStorage.setItem("jobId", this.jobId)
        const ql = localStorage.getItem("ql")
        if (ql) {
            this.questionsList = ql?.split(',')
        }
    }
}
</script>

<style scoped>
.qst-form-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    background-color: white;
    border: 1px solid #ccc;
    border-radius: 5px;
    position: relative;
}

.qst-form-item.disabled {
    background-color: #f0f0f0;
}

.q-box {
    font-weight: bold;
    margin-right: 10px;
}

button {
    margin-left: 10px;
    background-color: red;
    color: white;
    border: none;
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 5px;
}

button:hover {
    background-color: darkred;
}

.q-input {
    margin-right: 22px;
}

.delete-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    z-index: 1000;
    width: 14px;
    opacity: 0;
    transition: 300ms;
}

.qst-form-item:hover {
    .delete-icon {
        opacity: 1;
    }
}
</style>
