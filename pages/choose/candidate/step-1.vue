<template>
    <div class="steps-page">
        <NuxtLink class='close-btn-right' to='/dashboard'></NuxtLink>
        <div class="choose-option justify-content-center">
            <div class="step-select">
                <h3>What’s the Job Title?</h3>
                <p>Give the title, rest I’ll handle</p>
                <div class="chs-input margin-5">
                    <MazInput @focus="handleFocus" @blur="handleBlur" id="showData"
                        placeholder="E.g. Frontend Developer, Sales, Manager, etc." v-model="jobTitle" />
                    <div v-if="isFocused && filteredJobTitles.length" class="chs-input-data  scrollable">
                        <ul class="list-group">
                            <li v-for="(item, index) in filteredJobTitles" @click="setTitle(item.title)" :key="index"
                                class="list-group-item">
                                <p>{{ item.title }}</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 20%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <MazBtn color="transparent" style="visibility:hidden"></MazBtn>
                <NuxtLink v-if="jobTitle"
                    :to="`/choose/candidate/step-2?jobTitle=${jobTitle}&jobLevel=${jobLevel}&sv=${hasLimit}&limit=${limit}`">
                    <MazBtn color="black" right-icon="arrow-right-white">Next</MazBtn>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script>

import jobTitles from '@/public/job-titles.json';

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
            jobTitles: jobTitles,
            isFocused: false,
        };
    },
    computed: {
        filteredJobTitles() {
            const searchTerm = this.jobTitle.toLowerCase();
            return this.jobTitles.filter(item =>
                item.title.toLowerCase().startsWith(searchTerm)
            );
        }
    },
    methods: {
        setTitle(title) {
            this.jobTitle = title;
        },
        handleFocus() {
            this.isFocused = true;
        },
        handleBlur() {
            setTimeout(() => {
                this.isFocused = false;
            }, 200);
        },
    },
    mounted() {
        localStorage.removeItem("ql")
    }
}
</script>

<style scoped></style>