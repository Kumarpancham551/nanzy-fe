<template>
  <NuxtLayout name="job-creation">
    <template #title>Can you indicate the level of the job?</template>
    <template #subtitle>Please specify the job level for better matching.</template>

    <template #default>
      <div>

        <!-- Experience Level -->
        <div class="form-section experience-section">
          <p>What's the job level?</p>
          <MazRadioButtons
            v-model="state.step2.experienceLevel"
            :options="experienceOptions"
            name="experience-level"
          />
        </div>

        <!-- Work Type -->
        <div class="form-section work-type-section">
          <p>What's the work type?</p>
          <MazRadioButtons
            v-model="state.step2.workType"
            :options="workTypeOptions"
            name="work-type"
          />
        </div>

        <!-- Work Schedule -->
        <div class="form-section work-schedule-section">
          <p>What's the work schedule?</p>
          <MazRadioButtons
            v-model="state.step2.workSchedule"
            :options="workScheduleOptions"
            name="work-schedule"
            size="lg"
          />
        </div>

        <!-- Applicant Limit -->
        <div class="form-section">
          <p>Applicant Limit Cap</p>
          <span class="subtitle">How many applicants can apply through this link?</span>
          
          <div class="limit-controls">
            <MazSwitch
              v-model="applicantLimitEnabled"
              name="applicant-limit-switch"
            />

            <MazSlider
              v-if="applicantLimitEnabled"
              v-model="state.step2.applicantLimit"
              v-bind="sliderProps"
            />
          </div>
        </div>

        <!-- Post End Date -->
        <div class="form-section">
          <p>Post End Date</p>
          <span class="subtitle">Set the end date for automatic post expiration</span>
          
          <div class="date-group">
            <CustomSelect
              v-model="selectedDay"
              :options="dayOptions"
              label="Day"
              list-position="top right"
            />
            <CustomSelect
              v-model="selectedMonth"
              :options="monthOptions"
              label="Month"
              list-position="top right"
            />
            <CustomSelect
              v-model="selectedYear"
              :options="yearOptions"
              label="Year"
              list-position="top right"
            />
          </div>
        </div>

        <!-- Custom Questions -->
        <div class="form-section">
          <div class="toggle-header">
            <p>Want to ask something specific?</p>
            <MazSwitch
              v-model="customQuestionsEnabled"
              name="custom-questions-switch"
            />
          </div>
          
          <span class="subtitle" v-show="customQuestionsEnabled">
            Add your question here - Nenzy will include it in the interview.
          </span>

          <div v-show="customQuestionsEnabled">
            <div class="add-qst" @click="addQuestion(questionsList?.length)">
              <div class="add-qst-icon">
                <img src="/assets/icons/plus.svg" alt="" />
              </div>
              <p>Ask question <span>(Optional)</span></p>
            </div>
            <div class="add-qst-input">
              <div 
                v-for="(question, index) in questionsList" 
                :key="index" 
                class="qst-form-item"
              >
                <div class="q-box">Q</div>
                <MazInput 
                  v-model="questionsList[index]" 
                  color="black" 
                  class="q-input"
                />
                <div class="delete-icon" @click="deleteQuestion(index)">
                  <img src="/assets/icons/delete-icon.svg" alt="Delete" />
                </div>
              </div>
              <div class="qst-form-item">
                <div class="q-box">Q</div>
                <MazInput 
                  v-model="currentQuestion" 
                  @keydown.enter="addQuestion"
                  placeholder="Type your question here..." 
                  color="black" 
                  class="q-input"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </template>

    <template #footer>
      <JobCreationStepFooter
        @next="nextStep"
        @back="goBack"
        :disable-next="!isFormValid"
      />
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
import {
  MIN_DATE_OFFSET_DAYS,
  MAX_DATE_OFFSET_MONTHS,
  DEFAULT_DATE_OFFSET_MONTHS,
  getToday,
  addDays,
  addMonths
} from '@/utils/date'
import { createNewJob } from '~/services/jobs'

const { state, setLoading, updatePreview, resetJobCreation } = useJobCreation();

const applicantLimitEnabled = ref(!!state.value.step2.applicantLimit)
const DEFAULT_APPLICANT_LIMIT = 100
const MIN_APPLICANT_LIMIT = 10
const MAX_APPLICANT_LIMIT = 1000

// Update slider configuration
const sliderProps = computed(() => ({
  min: MIN_APPLICANT_LIMIT,
  max: MAX_APPLICANT_LIMIT,
  step: 10,
  size: '1.5rem',
}))

// Initialize applicant limit from state or default
if (!state.value.step2.applicantLimit) {
  state.value.step2.applicantLimit = DEFAULT_APPLICANT_LIMIT
}

// Set today, default (1 month), and max date (6 months)
const today = getToday()
const minDate = addDays(today, MIN_DATE_OFFSET_DAYS)
const maxDate = addMonths(today, MAX_DATE_OFFSET_MONTHS)
const defaultEndDate = addMonths(today, DEFAULT_DATE_OFFSET_MONTHS)

// Initialize date from state or default
const initialDate = state.value.step2.postEndDate 
  ? new Date(state.value.step2.postEndDate)
  : defaultEndDate

// Selected date parts
const selectedDay = ref(initialDate.getDate())
const selectedMonth = ref(initialDate.getMonth() + 1) // months: 1-12
const selectedYear = ref(initialDate.getFullYear())

// Questions handling
const customQuestionsEnabled = ref(!!state.value.step2.customQuestions?.length)
const questionsList = ref<string[]>(state.value.step2.customQuestions || [])
const currentQuestion = ref('')

// Update global state
const updateState = () => {
  state.value.step2.customQuestions = questionsList.value
    .map(q => q.trim())
    .filter(Boolean)
}

const addQuestion = (index?: number) => {
  if (currentQuestion.value.trim()) {
    questionsList.value.push(currentQuestion.value.trim())
    currentQuestion.value = ''
    updateState()
  }
}

const deleteQuestion = (index: number) => {
  questionsList.value.splice(index, 1)
  updateState()
}

// Year options
const yearOptions = computed(() => {
  const minYear = minDate.getFullYear()
  const maxYear = maxDate.getFullYear()
  return Array.from({ length: maxYear - minYear + 1 }, (_, i) => {
    const year = minYear + i
    return { label: String(year), value: year }
  })
})

// Month options based on year
const monthOptions = computed(() => {
  const y = selectedYear.value
  const isMinYear = y === minDate.getFullYear()
  const isMaxYear = y === maxDate.getFullYear()

  const startMonth = isMinYear ? minDate.getMonth() + 1 : 1
  const endMonth = isMaxYear ? maxDate.getMonth() + 1 : 12

  return Array.from({ length: endMonth - startMonth + 1 }, (_, i) => {
    const m = startMonth + i
    return {
      label: new Date(0, m - 1).toLocaleString('default', { month: 'long' }),
      value: m
    }
  })
})

// Day options based on year + month
const dayOptions = computed(() => {
  const y = selectedYear.value
  const m = selectedMonth.value
  const isMin = y === minDate.getFullYear() && m === minDate.getMonth() + 1
  const isMax = y === maxDate.getFullYear() && m === maxDate.getMonth() + 1

  const startDay = isMin ? minDate.getDate() : 1
  const endDay = isMax ? maxDate.getDate() : new Date(y, m, 0).getDate()

  return Array.from({ length: endDay - startDay + 1 }, (_, i) => {
    const d = startDay + i
    return { label: String(d).padStart(2, '0'), value: d }
  })
})

// Keep selectedDay within valid range
watch([selectedYear, selectedMonth], () => {
  const maxDay = dayOptions.value[dayOptions.value.length - 1]?.value || 1
  if (selectedDay.value > maxDay) {
    selectedDay.value = maxDay
  }
})

// Experience options
const experienceOptions = [
  { label: 'Fresher', value: 'Fresher' },
  { label: '1-2 years', value: '1-2 years' },
  { label: '3-5 years', value: '3-5 years' },
  { label: '6-9 years', value: '6-9 years' },
  { label: '10+ years', value: '10+ years' }
]

// Work type options
const workTypeOptions = [
  { label: 'Onsite', value: 'Onsite' },
  { label: 'Remote', value: 'Remote' },
  { label: 'Hybrid', value: 'Hybrid' }
]

// Work schedule options
const workScheduleOptions = [
  { label: 'Full-time', value: 'Full-time' },
  { label: 'Part-time', value: 'Part-time' },
  { label: 'Freelance', value: 'Freelance' }
]

// Form validation
const isFormValid = computed<boolean>(() => {
  return !!(
    state.value.step2.experienceLevel &&
    state.value.step2.workType &&
    state.value.step2.workSchedule &&
    state.value.step2.applicantLimit > 0
  )
})

const nextStep = async () => {
  if (!isFormValid.value) return

  try {
    setLoading(true);
    
    const date = new Date(selectedYear.value, selectedMonth.value - 1, selectedDay.value)
    // state.value.step2.postEndDate = date.toISOString().split('T')[0];
    state.value.step2.postEndDate = date.toISOString();

    // Process custom questions
    state.value.step2.customQuestions = questionsList.value
      .map(q => q.trim())
      .filter(Boolean)
    
    // Prepare job data, get comanyId and userId from auth or params
    const jobData = {
      companyId: state.value.companyId,
      userId: state.value.userId,
      jobTitleId: state.value.step1.jobTitle?._id,
      experienceLevel: state.value.step2.experienceLevel,
      workType: state.value.step2.workType,
      workSchedule: state.value.step2.workSchedule,
      applicantLimit: applicantLimitEnabled.value 
        ? state.value.step2.applicantLimit 
        : 0, // 0 means no limit
      postEndDate: state.value.step2.postEndDate,
      customQuestions: state.value.step2.customQuestions,
    };
    
    // Create the job
    const result = await createNewJob(jobData);
    
    if (result.success) {
      const jobId = result.job.jobDetails._id;
      updatePreview({
        jobDetails: result.job.jobDetails,
        jobDescription: result.job.jobContent
      });
      resetJobCreation()
      // TODO: add query created: true to show notification but it should only be showed once, not on refresh
      await navigateTo(`/jobs/my/${jobId}/draft`, { replace: true });
    } else {
      // Handle error (show toast/notification)
      console.error(result.message);
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setLoading(false);
  }
};

// Enter key navigation
useEnterKeyNavigation(nextStep, isFormValid)

const goBack = async () => {
  await navigateTo('/jobs/create/step-1')
}
</script>

<style scoped>

.form-section {
  margin-bottom: 2rem;
}

.form-section p {
  font-size: 20px;
  font-weight: 600;
}

.form-section .subtitle {
  color: #696767;
  font-weight: 400;
  font-size: 16px;
}

.m-radio-buttons {
  gap: 20px;
}

.limit-controls {
  margin-top: 15px;
}

::v-deep(.m-slider__btn) {
  background: #FF6641 !important;
  border-color: #ffffff !important;
}

::v-deep(.m-slider__btn span) {
  color: #ffffff !important;
}

::v-deep(.form-section .m-radio-buttons__items) {
  width: 152px;
  height: 60px;
  border-radius: 74px;
  background: #FFFFFF;
  box-shadow: 0px 13px 5px 0px #00000007;
  font-weight: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 300;
  font-size: 18px;
}

::v-deep(.form-section .--is-selected) {
  border: 3px solid #FFFFFF;
  color: #010101 !important;
}

::v-deep(.experience-section .--is-selected) {
  background-color: #FFF3DB !important; /* warm yellow */
}

::v-deep(.work-type-section .--is-selected) {
  background-color: #FFE9E3 !important; /* light red */
}

::v-deep(.work-schedule-section .--is-selected) {
  background-color: #D6E6FF !important; /* light blue */
}

::v-deep(.m-slider__bar) {
  background-color: lightgrey !important;
}

.limit-value {
  font-size: 0.9rem;
  font-weight: 500;
  text-align: center;
}

.limit-value.disabled {
  color: #666;
  opacity: 0.7;
}

.date-group {
  margin-top: 15px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

::v-deep(.m-select) {
  min-width: 100px;
  max-width: 120px;
}

::v-deep(.m-select-list) {
  min-width: 100px;
  max-width: 120px;
}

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

.add-qst {
  margin-top: 1rem;
}

.add-qst p {
  font-size: 16px;
  font-weight: 400;
}

.add-qst p span {
  font-style: italic;
}

</style>