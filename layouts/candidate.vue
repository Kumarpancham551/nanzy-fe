<template>
    <div class="leftcommon-page container-fluid">
        <div class="row">
            <div class="left-col col-lg-4 col-md-4 bg-gradient-main">
                <div class='post-created-left'>
                    <NuxtLink to="/dashboard/results">
                        <MazBtn class="back-btn" left-icon="back-cheveron">Back</MazBtn>
                    </NuxtLink>
                    <div class="cd-image">
                        <img v-if="profilePic" :src="profilePic" alt="pfp" referrerpolicy="no-referrer" class="pfp">
                        <MazAvatar v-else :caption="candidateName" size="4rem" rounded-size="xl" />
                    </div>
                    <div class="cd-title">
                        <span>{{ this?.currentResult?.jobId?.title }}</span>
                        <h1>{{ this?.currentResult?.candidateId?.name }}</h1>
                    </div>
                    <div class="cd-list">
                        <div class="cdl-icon-text">
                            <div class="cdl-icon">
                                <img src="/icons/mail.svg" alt="">
                            </div>
                            <p class="cdl-text">{{ this?.currentResult?.candidateId?.email }}</p>
                        </div>
                    </div>
                    <div v-if="!isQualified && rating && (role === 'owner' || role === 'admin')" class="cd-footer">
                        <MazBtn @click="handleQualifyCandidate(false)" color="black" outline>Not Qualified</MazBtn>
                        <MazBtn @click="handleQualifyCandidate(true)" color="black" left-icon="plusWhite">Qualified?
                        </MazBtn>
                    </div>
                </div>
            </div>
            <div class="right-col col-lg-8 col-md-8 scrollable">
                <slot />
            </div>
        </div>
    </div>
</template>

<script>
import { getRecentCandidateResults, notifyCandidate, qualifyCandidate } from "~/services/candidate";
import { getCompanyDetails, isAuthorizedUser } from '~/services/utils';

export default {
    data() {
        return {
            isQualified: true,
            userId: "",
            email: "",
            role: "",
            companyId: "",
            allResults: [],
            currentResult: {},
            candidateId: "",
            candidateName: "",
            profilePic: null,
            jobId: "",
            resultId: this.$route.query.resultId ?? "",
            rating: null,
            companyName: ""
        }
    },
    methods: {
        async handleQualifyCandidate(isQualified) {
            await qualifyCandidate(this.jobId, this.candidateId, isQualified)
            if (isQualified) {
                this.$router.push({
                    path: "/dashboard/candidate-select",
                    query: {
                        email: encodeURIComponent(this.email),
                        name: encodeURIComponent(this.candidateName),
                        title: encodeURIComponent(this?.currentResult?.jobId?.title)
                    }
                })
            } else {
                await notifyCandidate(this.email, null, this?.currentResult?.jobId?.title, this.companyName, false)
                this.$router.push({
                    path: "/dashboard",
                })
            }
        }
    },
    async mounted() {
        let currentUser = localStorage?.getItem('user');
        let currentParsedUser = {};
        if (currentUser) {
            currentParsedUser = JSON.parse(currentUser);
        }
        this.userId = currentParsedUser?._id;
        const page = this.$route.path
        const { isAuthorized, role } = await isAuthorizedUser(this.userId, page);
        this.role = role
        if (!isAuthorized) {
            console.log(`Unauthorized access for role: ${role} for page ${page}`);
        } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
        }
        this.companyId = localStorage.getItem("companyId")
        this.companyName = await getCompanyDetails(this.companyId)
        this.allResults = await getRecentCandidateResults(this.companyId, "?")
        this.currentResult = this.allResults?.filter((result) => result?._id === this.resultId)[0]
        console.log(this.currentResult)
        this.rating = this.currentResult?.rating
        this.isQualified = this.currentResult.isQualified
        this.candidateId = this.currentResult?.candidateId._id
        this.candidateName = this.currentResult?.candidateId.name
        this.profilePic = this.currentResult?.candidateId.profilePic
        this.jobId = this.currentResult?.jobId._id
        this.email = this.currentResult?.candidateId?.email
        console.log(!this.isQualified && !this.rating && (role === 'owner' || role === 'admin'))
    },
}
</script>

<style scoped>
.pfp {
    width: 350px;
}
</style>