<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div class="steps-page">
        <NuxtLink class='close-btn-right' to='/dashboard'></NuxtLink>
        <div class="choose-option justify-content-start">
            <!-- <h2 class="ch-title">Just few step…</h2> -->
            <div class="step-select">
                <h3>Tag a Department</h3>
                <p>This post result you can see in department</p>
                <div class="dp-select p-0">
                    <div class="col-md-12">
                        <div class="row">
                            <div class="col-md-12">
                                <ul class="list-group">
                                    <li v-for="(department, index) in departments" :key="index" class="list-group-item"
                                        :class="{ active: selectedDepartment.includes(department) }"
                                        @click="toggleDepartment(department)">
                                        <div class="dp-icon">
                                            <img :src="getDepartmentIcon(department)" alt="">
                                        </div>
                                        <p class="dp-text">{{ department }}</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- <Stepper /> -->
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 80%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose/candidate/step-3?jobTitle=${jobTitle}&jobLevel=${jobLevel}&sv=${hasLimit}&limit=${limit}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <NuxtLink v-if="selectedDepartment?.length > 0"
                    :to="`/choose/candidate/step-5?jobTitle=${jobTitle}&jobLevel=${jobLevel}&sv=${hasLimit}&limit=${limit}`">
                    <MazBtn color="black" right-icon="arrow-right-white">Next</MazBtn>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script>
import { getDepartments } from '~/services/department';

definePageMeta({
    layout: 'registration',
})

export default {
    data() {
        return {
            companyId: "",
            jobTitle: this.$route.query.jobTitle || "",
            jobLevel: this.$route.query.jobLevel || "",
            hasLimit: this.$route.query.sv || false,
            limit: this.$route.query.limit || 10000,
            selectedDepartment: [],
            departments: [],
            isLoading: false
        };
    },

    async mounted() {
        this.isLoading = true
        this.companyId = localStorage.getItem("companyId")
        this.departments = await getDepartments(this.companyId);
        const d = localStorage.getItem("d")
        if (d) {
            this.selectedDepartment = d?.split(',')
        }
        this.isLoading = false
    },

    methods: {
        toggleDepartment(departmentId) {
            const index = this.selectedDepartment.indexOf(departmentId);
            if (index > -1) {
                this.selectedDepartment.splice(index, 1);
            } else {
                this.selectedDepartment.push(departmentId);
                localStorage.setItem("d", this.selectedDepartment)
            }
        },
        getDepartmentIcon(department) {
            const icons = {
                'Sales': '/assets/icons/shakehand-icon.png',
                'Marketing': '/assets/icons/briefcase-icon.png',
                'Human Resource': '/assets/icons/human-icon.png',
                'Design': '/assets/icons/mountain-icon.png',
                'Help & Support': '/assets/icons/help-icon.png',
                'IT': '/assets/icons/setting-icon.png',
                'Customer Support': '/assets/icons/hand-icon.png',
            };
            return icons[department] || '/assets/icons/human-pc.png';
        },
    },
}

</script>

<style scoped></style>