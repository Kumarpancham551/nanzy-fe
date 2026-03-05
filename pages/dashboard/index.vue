<template>
  <div class="container-fluid">
    <div v-if="isLoading" class="fullscreen-loader">
      <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>

    <UnlockProModal />

    <transition name="toast-fade">
      <div v-if="errorMesaage" class="my-custom-toast toast-error">
        <div @click="closeToaster" class="close-icon">
          <svg width="6" height="6" viewBox="0 0 6 6">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z"
            />
          </svg>
        </div>
        <div class="toast-inner">
          <div class="left-icon">
            <img v-if="addSuccess" src="/icons/toast/success.svg" alt="" />
            <img v-else src="/icons/toast/error.svg" alt="" />
          </div>
          <div>
            <h3>{{ errorMesaage }}</h3>
            <p>{{ responseText }}</p>
          </div>
        </div>
      </div>
    </transition>

    <!-- Video Modal -->
    <div
      class="modal fade videomodal"
      id="demoVideoModal"
      tabindex="-1"
      aria-labelledby="demoVideoModal"
      ref="modal"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <button class="close-button" @click="hideModal">
            <svg width="15" height="15" viewBox="0 0 6 6">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z"
              />
            </svg>
          </button>
          <iframe
            ref="videoIframe"
            v-if="videoId"
            :src="videoUrl"
            allowfullscreen
            width="100%"
          ></iframe>
        </div>
      </div>
    </div>
    <!-- Video Modal -->

    <div class="dash-header">
      <div class="dash-title">
        <h4>Hi</h4>
        <h1>{{ companyName || userName }}</h1>
      </div>
      <div @click="showModal" class="dash-title-action">
        <div class="watch-icon-text">
          <div class="watch-text">
            <p>Watch</p>
            <span>Our walkthrough</span>
          </div>
          <div class="watch-icon">
            <span><img src="/assets/icons/play-icon-small.svg" alt="" /></span>
            <img src="/assets/watch-video.png" alt="" />
          </div>
        </div>
      </div>
    </div>
    <div class="dash-highlights">
      <div class="row">
        <div v-if="role !== 'admin'" class="col-lg-2">
          <NuxtLink @click="goToNextStep()">
            <div class="dh-block dh-hire dashbaord-hire">
              <div class="hire-icon">
                <img src="/assets/icons/plusBig.svg" alt="" />
              </div>
              <div class="hire-text">
                <h4>Hire</h4>
                <p>New onboarding with Nenzy</p>
              </div>
              <div class="hire-msked">
                <img src="/assets/hire-mask.png" alt="" />
              </div>
            </div>
          </NuxtLink>
        </div>
        <div class="col-lg-2">
          <div class="dh-block">
            <div class="dh-icon">
              <img src="/assets/icons/briefcase-icon.png" alt="" />
            </div>
            <div class="dh-text">
              <h1 v-if="candidateCount?.totalCandidates >= 0">
                {{ candidateCount?.totalCandidates }}
              </h1>
              <span v-else>
                <MazSpinner size="4em" color="transparent" />
              </span>
              <p>Total Candidates</p>
            </div>
          </div>
        </div>
        <div class="col-lg-2">
          <div class="dh-block">
            <div class="dh-icon">
              <img src="/assets/icons/human-pc.png" alt="" />
            </div>
            <div class="dh-text">
              <h1 v-if="candidateCount?.qualifiedCandidates >= 0">
                {{ candidateCount?.qualifiedCandidates }}
              </h1>
              <span v-else>
                <MazSpinner size="4em" color="transparent" />
              </span>
              <p>Qualified Candidates</p>
            </div>
          </div>
        </div>
        <div v-if="liveHireCount?.ongoingJobsCount >= 0" class="col-lg-2">
          <div class="dh-block">
            <div class="dh-icon">
              <img src="/assets/icons/help-icon.png" alt="" />
            </div>
            <div class="dh-text">
              <h1 v-if="liveHireCount?.ongoingJobsCount >= 0">
                {{ liveHireCount?.ongoingJobsCount }}
              </h1>
              <span v-else>
                <MazSpinner size="4em" color="transparent" />
              </span>
              <p>Ongoing Job postings</p>
            </div>
          </div>
        </div>
        <div class="col-lg-2"></div>
        <div v-if="role === 'admin'" class="col-lg-2"></div>
        <div class="col-lg-2">
          <div class="dh-block live-hiring">
            <div v-if="liveHireCount?.totalOngoingJobsCandidates > 0">
              <h1>
                {{ liveHireCount?.liveHireCount
                }}<span
                  >/{{ liveHireCount?.totalOngoingJobsCandidates ?? 0 }}</span
                >
              </h1>
            </div>
            <h1 v-else>0</h1>
            <p><span class="red-circle"></span> Live Hiring</p>
            <div v-if="firstThreeLiveHires" class="avatar-group">
              <div v-if="firstThreeLiveHires.candidate1">
                <img
                  class="candidatePfp"
                  v-if="firstThreeLiveHires.candidate1.profilePic"
                  :src="firstThreeLiveHires.candidate1.profilePic"
                  alt="Candidate 1"
                />
                <MazAvatar
                  v-else
                  :caption="firstThreeLiveHires.candidate1.name"
                />
              </div>
              <div v-if="firstThreeLiveHires.candidate2">
                <img
                  class="candidatePfp"
                  v-if="firstThreeLiveHires.candidate2.profilePic"
                  :src="firstThreeLiveHires.candidate2.profilePic"
                  alt="Candidate 2"
                />
                <MazAvatar
                  v-else
                  :caption="firstThreeLiveHires.candidate2.name"
                />
              </div>
              <div v-if="firstThreeLiveHires.candidate3">
                <img
                  class="candidatePfp"
                  v-if="firstThreeLiveHires.candidate3.profilePic"
                  :src="firstThreeLiveHires.candidate3.profilePic"
                  alt="Candidate 3"
                />
                <MazAvatar
                  v-else
                  :caption="firstThreeLiveHires.candidate3.name"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="filters">
      <ul style="flex-wrap: wrap">
        <div v-for="(dept, index) in departments" class="dprt-flex">
          <button
            :class="{
              'btn btn-rounded': true,
              selected: selectedDepartment === dept,
            }"
            @click="filterDepartment(dept)"
          >
            {{ dept }}
          </button>
        </div>
        <li
          v-if="canAddDepartment"
          class="add"
          data-bs-toggle="offcanvas"
          href="#manage-department-drawer"
          role="button"
          aria-controls="offcanvasExample"
        >
          <img src="/assets/icons/plus.svg" alt="" />
        </li>
      </ul>
    </div>
    <div class="list-block">
      <h4 v-if="recentResult" class="list-title">{{ 'Recent Results' }}</h4>
      <span class="mini-loader" v-else>
        <MazSpinner color="transparent" size="4em" />
      </span>
      <div v-if="recentResult" class="list-row">
        <div class="row">
          <UserCard
            v-for="(result, index) in recentResult.slice(0, 6)"
            :key="result?.candidateId?._id"
            :fullName="result?.candidateId?.name"
            :jobTitle="result?.jobId?.title"
            :rating="result?.rating"
            :ratingDate="result?.ratingDate"
            :resultId="result?._id"
            :experience="result?.experience"
            :location="result?.location"
            :profilePic="result?.candidateId?.profilePic"
            :index="index"
            :candidateId="result?.candidateId?._id"
            :jobId="result?.jobId?._id"
            :resultObj="result"
          />
        </div>
      </div>
    </div>

    <div
      class="offcanvas manage-department-drawer offcanvas-end"
      tabindex="-1"
      id="manage-department-drawer"
      aria-labelledby="offcanvasExampleLabel"
    >
      <div class="offcanvas-header global-header">
        <h5 class="offcanvas-title" id="offcanvasExampleLabel">Departments</h5>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div class="offcanvas-body scrollable">
        <div class="off-body-inner">
          <div
            class="add-new-text"
            style="display: flex; flex-direction: column; gap: 12px"
          >
            <input
              type="text"
              id="showDrop"
              placeholder="Add New"
              v-model="newDepartment"
            />
            <MazBtn
              data-bs-toggle="offcanvas"
              href="#manage-department-drawer"
              aria-controls="offcanvasExample"
              color="black"
              class="add-btn"
              size="sm"
              style="margin-inline: auto"
              @click="handleAddNewDepartment"
            >
              + Add</MazBtn
            >
          </div>

          <ul class="dpList">
            <li v-if="departments" v-for="dept in departments" :key="dept._id">
              <div class="dpl-icon">
                <img src="/assets/icons/shakehand-icon.png" alt="" />
              </div>
              <p class="dpl-text">{{ dept }}</p>
              <div class="dpl-active">
                <img src="/icons/check-filled.svg" alt="" />
              </div>
              <div class="delete-icon" @click="handleDeleteDepartment(dept)">
                <img src="/public/assets/icons/delete-icon.svg" alt="Delete" />
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRuntimeConfig } from '#app'
import UserCard from '@/components/UserCard.vue' // Import UserCard component
import axios from 'axios'
import Cookies from 'js-cookie'
import { defineComponent } from 'vue'
import {
  getCompanyCandidatesCount,
  getLiveHireCount,
  getRecentCandidateResults,
} from '~/services/candidate'
import {
  addNewDepartment,
  deleteDepartment,
  getDepartments,
} from '~/services/department'
import { navigateToDashboard } from '~/services/navigation'
import { checkFreeInterviewListing } from '~/services/interview'
import { isAuthorizedUser, getCompanyDetails } from '~/services/utils'

definePageMeta({
  layout: 'dashboard',
})

export default defineComponent({
  components: {
    UserCard,
  },
  data() {
    return {
      allJobPostings: null, // Initialize allJobPostings as null
      userId: '',
      userName: '',
      userEmail: '',
      candidateCount: {},
      role: '',
      companyId: '',
      companyName: '',
      companySize: '',
      selectedDepartment: [],
      departments: [],
      departmentFilter: [],
      newDepartment: '',
      recentResult: null,
      liveHireCount: {},
      responseText: '',
      errorMesaage: '',
      addSuccess: false,
      isLoading: false,
      firstThreeLiveHires: [],
      subscription: {},
      isNewCompany: false,
      interviewCount: 0,
      jobCount: 0,
      videoId: 'S_yUvpp4y4c',
    }
  },

  methods: {
    showModal() {
      $(this.$refs.modal).modal('show')
    },
    hideModal() {
      $(this.$refs.modal).modal('hide')
    },
    stopVideo() {
      this.$refs.videoIframe.src = ''
      this.$refs.videoIframe.src = this.videoUrl
    },

    async handleAddNewDepartment() {
      try {
        if (!this.newDepartment) {
          return
        } else if (!this.subscription) {
          this.addSuccess = false
          this.errorMesaage = 'Failed to add department!'
          this.responseText = 'Upgrade to add more departments'
          this.newDepartment = ''
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
          this.openUnlockModal()
          return
        } else {
          this.departments = await addNewDepartment(
            this.companyId,
            this.newDepartment
          )
          this.newDepartment = ''
          this.addSuccess = true
          this.errorMesaage = 'Added new department!'
          this.responseText = ''
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
        }
      } catch (error) {
        this.addSuccess = false
        this.errorMesaage = 'Failed to add department!'
        this.responseText = ''
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
        console.log(error)
      }
    },

    async handleDeleteDepartment(department) {
      this.departments = await deleteDepartment(department, this.companyId)
      this.addSuccess = true
      this.errorMesaage = 'Department Deleted!'
      setTimeout(() => {
        this.closeToaster()
      }, 4000)
      this.responseText = ''
    },

    async filterDepartment(dept) {
      if (this.selectedDepartment === dept) {
        this.selectedDepartment = null
      } else {
        this.selectedDepartment = dept // dept1+dept2+..
      }
      let params = '?'
      if (this.selectedDepartment) {
        params += `department=${encodeURIComponent(this.selectedDepartment)}`
      }
      const results = await getRecentCandidateResults(this.companyId, params)
      this.recentResult = results
    },

    closeToaster() {
      this.errorMesaage = ''
    },

    openUnlockModal() {
      const modalElement = document.getElementById('unlockProModal')
      if (modalElement) {
        const modalInstance = new bootstrap.Modal(modalElement)
        modalInstance.show()
      }
    },
    closeUnlockModal() {
      const modalElement = document.getElementById('unlockProModal')
      if (modalElement) {
        const modalInstance = new bootstrap.Modal(modalElement)
        modalInstance.hide()
      }
      const backdrop = document.querySelector('.modal-backdrop')
      if (backdrop) {
        backdrop.remove()
      }
    },

    async fetchLiveHire() {
      this.liveHireCount = await getLiveHireCount(this.companyId)
      this.firstThreeLiveHires = this.liveHireCount?.firstThreeLiveHires
    },

    async fetchInterviewListing() {
      try {
        const response = await checkFreeInterviewListing(this.companyId)
        this.isNewCompany = response.isNewCompany
        this.interviewCount = response.interviewCount
        this.jobCount = response.jobCount

        if (this.isNewCompany && this.interviewCount >= 2) {
          this.openUnlockModal()
        }
      } catch (error) {
        console.error('Error fetching interview listing:', error)
        return null
      }
    },
    async goToNextStep() {
      if (
        (this.isNewCompany && this.jobCount > 0) ||
        (this.isNewCompany && this.interviewCount >= 2)
      ) {
        this.openUnlockModal()
      } else {
        await navigateTo('/jobs/create/step-1')
      }
    },
  },

  computed: {
    canAddDepartment() {
      return this.role === 'owner'
    },

    videoUrl() {
      return `https://www.youtube.com/embed/${this.videoId}?autoplay=0&controls=0&rel=0&modestbranding=0`
    },
  },

  async mounted() {
    $(this.$refs.modal).on('hide.bs.modal', this.stopVideo)

    // this.isLoading = true
    const token = Cookies.get('access_token')
    if (!token) {
      this.$router.push('/user-registration/login')
    } else {
      let currentUser = localStorage?.getItem('user')
      let currentParsedUser = {}
      if (currentUser) {
        currentParsedUser = JSON.parse(currentUser)
      }
      this.userName = currentParsedUser?.name
      this.userEmail = currentParsedUser?.email
      this.companyName = localStorage.getItem('companyName')
      this.selectedDepartment = localStorage
        .getItem('selectedDepartment')
        ?.split(',')
      this.userId = currentParsedUser?._id
      const page = this.$route.path

      let sub = localStorage.getItem('sub')
      if (sub) {
        sub = JSON.parse(sub)
        this.subscription = sub
      }
      const companyEmployee = JSON.parse(
        localStorage.getItem('companyEmployee')
      )
      localStorage.setItem('companyId', companyEmployee?.companyId)

      const { isAuthorized, role } = await isAuthorizedUser(this.userId, page)
      this.role = role

      if (!isAuthorized) {
        console.log(`Unauthorized access for role: ${role} for page ${page}`)
        try {
          const token = Cookies.get('access_token')
          if (token) {
            navigateToDashboard(this.$router)
          }
        } catch (error) {
          console.error('Error navigating:', error)
        }
      } else {
        console.log(`User is authorized with role: ${role} for page ${page}`)
      }

      this.companyId = localStorage.getItem('companyId')
      this.companyName = localStorage.getItem('companyName')
      // if (role === 'owner') {
      //     this.departments = await getDepartments(this.companyId);
      // } else {
      //     this.departments = companyEmployee.departments
      // }
      await this.fetchInterviewListing(this.companyId)
      this.candidateCount = await getCompanyCandidatesCount(this.companyId)
      // this.recentResult = []
      this.recentResult = await getRecentCandidateResults(this.companyId, '?')
      this.liveHireCount = await getLiveHireCount(this.companyId)
      this.firstThreeLiveHires = this.liveHireCount?.firstThreeLiveHires
      setInterval(async () => {
        await this.fetchLiveHire()
      }, 20000)
    }
    localStorage.removeItem('magicLink')
    localStorage.removeItem('jobId')
    localStorage.removeItem('d')
    localStorage.removeItem('ql')
    // this.closeUnlockModal()
    // this.isLoading = false
    localStorage.removeItem('resultInfo')
  },

  beforeDestroy() {
    $(this.$refs.modal).off('hide.bs.modal', this.stopVideo)
  },
})
</script>

<style scoped>
.modal.show {
  display: block !important;
  background-color: rgba(0, 0, 0, 0.5);
}
.selected {
  background-color: black;
  color: white;
}

.dpList li {
  position: relative;
}

.dpList li .delete-icon {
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

.dpList li:hover .delete-icon {
  opacity: 1;
}

.loader-1 {
  width: 40px;
}

.faded-zero {
  color: rgb(196, 196, 196);
}

.candidatePfp {
  width: 40px;
  border-radius: 100%;
}
</style>
