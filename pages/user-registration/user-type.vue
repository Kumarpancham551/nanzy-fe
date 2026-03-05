<template>
  <NuxtLink class="close-btn-right usertype-close" to="/home"></NuxtLink>
  <div class="usertype-page">
    <div class="choose-option">
      <div class="step-select">
        <img class="step-select-img" src="/assets/login-user.png" />
        <h3>I’m a</h3>
        <p>Select whether you are a company or a candidate</p>
        <div class="select-user">
          <MazRadioButtons
            v-model="selectedCompetition"
            :options="competitions"
            orientation="col"
            @update:model-value="handleUpdateUser"
          >
            <template
              #default="{ option, selected }"
              :class="['radio-option', { selected }]"
            >
              <div style="display: flex; align-items: center">
                <div class="icons">
                  <img :src="`/assets/icons/${option.icon}`" alt="icon" />
                </div>
                <div style="display: flex; flex-direction: column">
                  <span>
                    {{ option.title }}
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
  </div>
</template>

<script setup>
import MazRadioButtons from 'maz-ui/components/MazRadioButtons'
import Cookies from 'js-cookie'
import { updateUser } from '~/services/utils'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const userId = ref('')
const selectedCompetition = ref(0)

const companyName = ref(route.query.companyName || '')
const companySize = ref(route.query.companySize || '')
const selectedDepartment = ref(route.query.depts || [])

const competitions = [
  {
    value: 1,
    icon: 'briefcase.svg',
    label: 'Company',
    title: "I'm an Employer",
    areaName: 'I want to use Nenzy.ai to hire talent for my company.',
  },
  {
    value: 2,
    icon: 'job-seeker.svg',
    label: 'Candidate',
    title: 'I’m a Job Seeker',
    areaName: 'I want to get interviewed by Nenzy.ai and get hired faster.',
  },
]

const nextStepLink = computed(() => {
  if (!selectedCompetition.value) return ''
  return selectedCompetition.value === 1
    ? router.push(
        `/user-registration/add-info?userType=${
          competitions[selectedCompetition.value - 1].label
        }`
      )
    : router.push('/candidate')
})

const handleUpdateUser = async () => {
  if (selectedCompetition.value) {
    const updatedUser = await updateUser(
      userId.value,
      competitions[selectedCompetition.value - 1].label
    )

    nextStepLink.value
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }
}

onMounted(() => {
  const token = Cookies.get('access_token')
  if (!token) {
    router.push('/user-registration/login')
    return
  }

  const isCompanyCreated = localStorage.getItem('isCompanyCreated')
  if (isCompanyCreated) {
    router.push('/dashboard')
  }

  const userType = route.query.userType || ''
  if (userType) {
    const competition = competitions.find((comp) => comp.label === userType)
    if (competition) {
      selectedCompetition.value = competition.value
    }
  }

  const user = localStorage.getItem('user')
  if (user) {
    userId.value = JSON.parse(user)._id
  }
})
</script>

<style lang="scss">
.usertype-close {
  background-image: url('data:image/svg+xml,<svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.451 0L4.238 3.213L1.024 0L0 1.025L3.213 4.238L0 7.451L1.024 8.475L4.238 5.262L7.451 8.475L8.475 7.451L5.262 4.238L8.475 1.025L7.451 0Z" fill="%23010101"/></svg>');
  background-repeat: no-repeat;
  background-position: center center;
}
.usertype-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  .choose-option {
    padding: 1rem;
    width: 100%;
    max-width: 520px;
    margin: auto;
  }

  .step-select-img {
    max-width: 130px;
    margin-bottom: -15px;
  }

  h3 {
    margin-bottom: 0;
  }

  p {
    margin-bottom: 1rem;
    font-size: 14px;
  }

  .select-user {
    .m-radio-buttons {
      gap: 15px !important;
    }
    .m-radio-buttons__items {
      background-color: #ffffff !important;
      border-radius: 10px;
      padding: 18px 20px;
      box-shadow: none !important;
      .icons {
        width: 50px;
        height: 50px;
        background: #ffffff;
        border: 1px solid #cecece;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 10px;
      }
      &:hover {
        background: rgba(#ffffff, 0.6) !important;
        .icons {
          background: rgba(#ffffff, 0.6) !important;
        }
      }
    }
  }
}
</style>
