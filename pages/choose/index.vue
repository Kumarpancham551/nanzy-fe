<template>
    <div class="steps-page">
        <div class="choose-option">
            <h2 class="ch-title">Just a few steps…</h2>
            <div class="step-select">
                <h3>I’m a</h3>
                <p>Select whether you are a company or a candidate</p>
                <div class="step-flow">
                    <MazRadioButtons v-model="selectedCompetition" :options="competitions" orientation="col">
                        <template #default="{ option, selected }">
                            <div style="display: flex;">
                                <div style="display: flex; flex-direction: column;">
                                    <span>
                                        {{ option.label }}
                                    </span>
                                    <span :class="{ 'maz-text-muted': !selected }">
                                        {{ option.areaName }}
                                    </span>
                                </div>
                            </div>
                        </template>
                    </MazRadioButtons>
                </div>
            </div>
        </div>
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 25%"></span>
            </div>
            <div class="btn-group">
                <NuxtLink to="/choose">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <NuxtLink v-if="selectedCompetition" :to="nextStepLink">
                    <MazBtn @click="handleUpdateUser" color="black" right-icon="arrow-right-white">Next</MazBtn>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>


<script>
definePageMeta({
    layout: 'registration',
});

import MazRadioButtons from 'maz-ui/components/MazRadioButtons';
import MazAvatar from 'maz-ui/components/MazAvatar';
import MazBtn from 'maz-ui/components/MazBtn';
import { updateUser } from "~/services/utils"

export default {
    components: {
        MazRadioButtons,
        MazAvatar,
        MazBtn
    },
    data() {
        return {
            userId: "",
            selectedCompetition: 0,
            companyName: this.$route.query.companyName || "",
            companySize: this.$route.query.companySize || "",
            selectedDepartment: this.$route.query.depts || [],
            competitions: [
                {
                    value: 1,
                    label: "Company",
                    areaName: "I'm interested in implementing Nenzy.ai at my company",
                },
                {
                    value: 2,
                    label: "Candidate",
                    areaName: "I'm applying for a job at a company that uses Nenzy.ai",
                },
            ],
        };
    },
    methods: {
        async handleUpdateUser() {
            const updatedUser = await updateUser(this.userId, this.competitions[this.selectedCompetition - 1].label)
            localStorage.setItem("user", JSON.stringify(updatedUser))
        }
    },
    computed: {
        nextStepLink() {
            if (!this.selectedCompetition) return '';
            return this.selectedCompetition === 1
                ? `/choose/company/step-1?userType=${this.competitions[this.selectedCompetition - 1].label}&companyName=${this.companyName}&companySize=${this.companySize}&depts=${this.selectedDepartment}`
                : "/candidate";
        }
    },
    mounted() {
        const isCompanyCreated = localStorage.getItem("isCompanyCreated")
        if (isCompanyCreated) {
            this.$router.push("/dashboard")
        }
        const userType = this.$route.query.userType || "";
        if (userType) {
            const competition = this.competitions.find(comp => comp.label === userType);
            if (competition) {
                this.selectedCompetition = competition.value;
            }
        }
        this.userId = JSON.parse(localStorage.getItem('user'))._id;
    }
};
</script>
