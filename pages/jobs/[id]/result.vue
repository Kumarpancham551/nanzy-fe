<template>
  <div class="container-fluid">
    <div v-if="isLoading" class="fullscreen-loader">
      <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div class="container position-relative">
      <div class="back-button">
        <NuxtLink to="/dashboard">
          <MazBtn class="back-btn" left-icon="back-cheveron">Back</MazBtn>
        </NuxtLink>
      </div>
      <div class="result-container">
        <MetricksDetail
          :companyName="companyName"
          :duration="resultData?.duration"
          :questions="resultData?.questions?.length"
          :ratingDate="formatDate(resultData?.ratingDate ?? new Date())"
          :jobTitle="resultData?.jobId?.jobTitleId?.title"
          :companyLogo="resultData?.logo"
        />
        <ProfileSection
          :role="resumeData?.extractedData?.experience[0]?.jobTitle"
          :user="resumeData?.userId"
          :experience="resumeData?.extractedData?.experienceLevel"
          :userRole="userRole"
          :jobId="route?.id"
          :candidateId="route?.query?.candidateId"
          :title="resultData?.jobId?.title"
          :companyName="companyName"
        />
        <FinishProfile v-if="!userRole" />
        <TabSection />
        <FeedbackSection
          :summaryText="resultData?.summaryText"
          :summaryTitle="resultData?.summaryTitle"
          :overallRating="resultData?.metrics?.overallRating"
          :communication="resultData?.metrics?.communication"
          :confidence="resultData?.metrics?.confidence"
          :problemSolving="resultData?.metrics?.problemSolving"
          :skills="resultData?.metrics?.skills"
          :adaptability="resultData?.metrics?.adaptability"
          :collaboration="resultData?.metrics?.collaboration"
          :leadership="resultData?.metrics?.leadership"
        />
        <ResumeComponent :candidateResumeId="route?.query?.candidateId" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue'
import { getCompanyDetails } from '~/services/utils'
import { getCandidateResultForCompany } from '~/services/results'

const router = useRouter()
const route = useRoute()

const userRole = ref(null)
let resultData = reactive(null)
let resumeData = reactive(null)
const isLoading = ref(false)
const companyName = ref(null)

onBeforeMount(async () => {
  fetchResult()
  userRole.value = localStorage.getItem('companyId')

  companyName.value = await getCompanyDetails(userRole.value)
})

async function fetchResult() {
  isLoading.value = true
  try {
    const { result, resume, success } = await getCandidateResultForCompany()
    console.log(result, 'result')
    console.log(resume, 'resume')

    resultData = result
    resumeData = resume
  } catch (error) {
    router.push('/dashboard')
    console.error('Error signing up:', error)
  }
  isLoading.value = false
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  const day = date.getUTCDate()
  const month = date.toLocaleString('en-US', { month: 'short' })

  return `${month} ${day} `
}
</script>

<style lang="scss" scoped>
.result-container {
  max-width: 1000px;
  margin: auto;
  width: 100%;
}

.back-button {
  position: absolute;
  top: 0;
  left: 0;

  @media screen and (max-width: 991px) {
    position: initial;
    margin-top: 1rem;
  }
}
</style>
