<template>
    <div class="steps-page">
        <div class="choose-option justify-content-center">
            <!-- <h2 class="ch-title">Just a few steps…</h2> -->
            <div class="step-select">
                <h3>What’s your company size?</h3>
                <p>How large is your company’s workforce?</p>
                <div class="chs-select">
                    <MazRadioButtons v-model="companySize" :options="competitions" orientation="col | row">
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
                <span class="stripe-black" style="width: 66%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose/company/step-1?userType=${userType}&companyName=${companyName}&companySize=${companySize}&depts=${selectedDepartment}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <NuxtLink v-if="companySize"
                    :to="`/choose/company/step-3?userType=${userType}&companyName=${companyName}&companySize=${companySize}&depts=${selectedDepartment}`">
                    <MazBtn color="black" right-icon="arrow-right-white">Next</MazBtn>
                </NuxtLink>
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
            userType: this.$route.query.userType || "",
            companyName: this.$route.query.companyName || "",
            selectedDepartment: this.$route.query.depts || [],
            companySize: "",
            competitions: [{
                value: "1",
                label: "Less than 10",
            },
            {
                value: "2",
                label: "11 - 50",
            },
            {
                value: "3",
                label: "51 - 200",
            },
            {
                value: "4",
                label: "201 - 1000",
            },
            {
                value: "5",
                label: "1001 - 5000",
            },
            {
                value: "6",
                label: "More than 5000",
            },
            ],
        };
    },
    mounted() {
        const isCompanyCreated = localStorage.getItem("isCompanyCreated")
        if (isCompanyCreated) {
            this.$router.push("/dashboard")
        }
        const size = this.$route.query.companySize;
        if (size) {
            const competition = this.competitions.find(comp => comp.value === size);
            if (competition) {
                this.companySize = competition.value;
            }
        }
        this.companySize = this.competitions[Number(this.$route.query.companySize) - 1]?.value || ""
    },
}
</script>
