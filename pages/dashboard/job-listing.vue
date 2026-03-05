<template>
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
  <div class="container-fluid">
    <div class="dash-header">
      <div class="dash-title">
        <h4>Manage</h4>
        <h1>Job listings</h1>
      </div>
      <div class="dash-title-action">
        <div class="search-filter">
          <div class="dropdown-search">
            <div class="search-input">
              <img
                class="search-icon"
                src="/assets/icons/search-icon.svg"
                width="10px"
                height="10px"
                alt=""
              />
              <input
                class="ip-search"
                type="text"
                placeholder="Search"
                v-model="searchQuery"
                @input="searchCandidate"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="dash-highlights">
      <div class="row">
        <div class="col-lg-2">
          <NuxtLink @click="goToNextStep()">
            <div class="dh-block dh-hire h-small">
              <div class="hire-icon">
                <img src="/assets/icons/plusBig.svg" alt="" />
              </div>
              <div class="hire-text">
                <h4>Start Hiring</h4>
                <p>by posting a job</p>
              </div>
              <div class="hire-msked">
                <img src="/assets/mask-result.png" alt="" />
              </div>
            </div>
          </NuxtLink>
        </div>
        <div class="col-lg-2">
          <div class="dh-block h-small">
            <div class="dh-icon">
              <img src="/assets/icons/briefcase-icon.png" alt="" />
            </div>
            <div class="dh-text">
              <h1 v-if="jobs">{{ jobs.length ?? 0 }}</h1>
              <span v-else>
                <MazSpinner size="1.6em" color="transparent" />
              </span>
              <p>Jobs Post</p>
            </div>
          </div>
        </div>
        <!-- <div class="col-lg-2">
          <div class="dh-block h-small">
            <div class="dh-icon">
              <img src="/assets/icons/human-pc.png" alt="" />
            </div>
            <div class="dh-text">
              <h1 v-if="departments">{{ departments?.length }}</h1>
              <span v-else>
                <MazSpinner size="1.6em" color="transparent" />
              </span>
              <p>Departments</p>
            </div>
          </div>
        </div> -->
      </div>
    </div>
    <!-- 
    <div class="filters">
      <ul style="flex-wrap: wrap">
        <li
          v-if="departments"
          v-for="(dept, index) in departments"
          :key="index"
          :class="{ selected: selectedDepartments.includes(dept) }"
          @click="toggleDepartmentFilter(dept)"
        >
          {{ dept }}
        </li>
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
    </div> -->
    <div class="filters">
      <ul style="flex-wrap: wrap">
        <li
          v-for="(tab, index) in tabs"
          :key="index"
          :class="{ selected: selectedTab === tab.value }"
          @click="filterJobsData(tab)"
        >
          {{ tab.label }}
        </li>
      </ul>
    </div>

    <div class="list-block">
      <div class="table-row table-responsive">
        <table class="table job-table-ls">
          <thead>
            <tr>
              <th scope="col">Roles</th>
              <th scope="col">Date</th>
              <th scope="col">Magic Link URL</th>
              <th scope="col">Qualified</th>
              <th scope="col">Limit Cap</th>
              <th scope="col">Total Candidate</th>
              <th scope="col">Publish</th>
              <th scope="col">Invite</th>
            </tr>
          </thead>
          <tbody>
            <span class="mini-loader" v-if="!jobs">
              <MazSpinner color="transparent" size="4em" />
            </span>
            <template v-if="jobs" v-for="job in filteredJobs" :key="job._id">
              <tr class="job-tr">
                <th scope="row">
                  <div class="tb-icon-text">
                    <div class="tb-icon">
                      <img src="/assets/icons/shakehand-icon.png" alt="" />
                    </div>
                    <div class="tb-text">
                      <p>{{ job?.title }}</p>
                      <span>{{ allJobLevels[Number(job?.level) - 1] }}</span>
                    </div>
                  </div>
                </th>
                <td>
                  <span class="tb-date">{{ formatDate(job?.endDate) }}</span>
                </td>
                <td>
                  <div class="job-url">
                    <div
                      @click="
                        copyTextToClipboard(
                          `${job?.magicLink}&companyId=${companyId}`
                        )
                      "
                      class="jb-icon"
                    >
                      <img src="/icons/copyGray.svg" alt="" />
                    </div>
                    <NuxtLink>{{
                      `${job?.magicLink}&companyId=${companyId}`
                    }}</NuxtLink>
                  </div>
                </td>
                <td>
                  <p class="ql-box">{{ job?.qualifiedCandidates }}</p>
                </td>
                <td>
                  <p class="limit-box">{{ job?.applicantLimit }}</p>
                </td>
                <td>
                  <div class="total-cand">
                    <div v-if="job?.totalApplicants" class="avatar-group">
                      <div
                        v-for="(profilePic, index) in job.firstThreeCandidates
                          .profilePics"
                        :key="index"
                        class="avatar-item"
                      >
                        <img
                          class="candidatePfp"
                          v-if="profilePic"
                          :src="profilePic"
                          :alt="job.firstThreeCandidates.candidateNames[index]"
                        />
                        <MazAvatar
                          v-else
                          :caption="
                            job.firstThreeCandidates.candidateNames[index]
                          "
                        />
                      </div>
                    </div>
                    <p>
                      <span v-if="job?.totalApplicants">
                        <span v-if="job?.totalApplicants > 3"
                          >+ {{ job?.totalApplicants - 3 }}
                        </span>
                      </span>
                    </p>
                  </div>
                </td>
                <td>
                  <div class="make-public publish-switch">
                    <MazSwitch
                      :model-value="job.isActive"
                      @update:model-value="
                        (switchValue) => handlePublishJob(switchValue, job._id)
                      "
                      name="capLimit"
                    >
                    </MazSwitch>
                  </div>
                </td>
                <td>
                  <MazBtn
                    @click="getJobId(job?._id)"
                    color="black"
                    class="invite-btn"
                    data-bs-toggle="offcanvas"
                    href="#global-drawer"
                    role="button"
                    aria-controls="offcanvasExample"
                    size="sm"
                    >+ Invite</MazBtn
                  >
                </td>
                <td>
                  <div class="btn-group dropstart job-drop">
                    <button
                      type="button"
                      class="btn btn-link dropdown-toggle"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/icons/menu-dots.svg" alt="" />
                    </button>
                    <ul class="dropdown-menu">
                      <li>
                        <a
                          @click="
                            handleOpenEdit(
                              job?._id,
                              job?.applicantLimit,
                              job?.endDate
                            )
                          "
                          class="dropdown-item"
                          data-bs-toggle="offcanvas"
                          href="#edit-drawer"
                          >Edit</a
                        >
                      </li>
                      <li>
                        <hr class="dropdown-divider" />
                      </li>
                      <li>
                        <a
                          @click="handleOpenDelete(job?._id)"
                          class="dropdown-item"
                          data-bs-toggle="modal"
                          href="#warnBeforeModal"
                          >Delete</a
                        >
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
              <tr class="spacer"></tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>

    <!-- OffCanvas Global Page -->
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
    <!-- End of OffCanvas Global Page -->

    <!-- Edit Jobpost -->
    <div
      class="offcanvas offcanvas-end"
      tabindex="-1"
      id="edit-drawer"
      aria-labelledby="offcanvasExampleLabel"
    >
      <div class="offcanvas-header global-header">
        <h5 class="offcanvas-title" id="offcanvasExampleLabel">Edit Jobrole</h5>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div class="offcanvas-body scrollable">
        <div class="off-body-inner">
          <div>
            <div class="fl-email-block">
              <p>Edit Applicant Limit</p>
              <MazInput
                v-model="applicantLimit"
                placeholder="Applicant limit"
                type="number"
                min="1"
              />
            </div>
            <div class="box-limit-data">
              <MazPicker
                class="date"
                v-model="endDate"
                color="black"
                label="Edit end date"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="fl-footer">
        <MazBtn
          @click="handleEditJobrole"
          color="black"
          data-bs-toggle="offcanvas"
          href="#edit-drawer"
          role="button"
        >
          Update
        </MazBtn>
      </div>
    </div>
    <!-- End of Edit Jobpost -->

    <!-- Invite Candidate -->
    <div
      class="offcanvas result-drawer offcanvas-end"
      tabindex="-1"
      id="global-drawer"
      aria-labelledby="offcanvasExampleLabel"
    >
      <div class="offcanvas-header global-header">
        <h5 class="offcanvas-title" id="offcanvasExampleLabel">
          Invite Candidate
        </h5>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div class="offcanvas-body scrollable">
        <div class="off-body-inner">
          <div>
            <div class="fl-email-block">
              <MazInput v-model="email" left-icon="mail" placeholder="Email" />
              <span v-if="emailError" class="error-text">{{ emailError }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="fl-footer">
        <MazBtn @click="clearMail" color="transparent" outline
          >Clear all</MazBtn
        >
        <MazBtn
          v-if="canInvite"
          @click="handleInviteCandidate"
          color="black"
          data-bs-toggle="offcanvas"
          role="button"
          aria-controls="offcanvasExample"
        >
          Invite
        </MazBtn>
      </div>
    </div>
    <!-- End of Invite Candidate -->

    <!-- Delete job role Modal Start -->
    <div
      class="modal fade sure-modal"
      id="warnBeforeModal"
      tabindex="-1"
      aria-labelledby="warnBeforeModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <button
            type="button"
            class="close-btn"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <img src="/icons/toast/warning.svg" />
          </button>
          <div class="modal-body">
            <div class="animation-circle">
              <Vue3Lottie animationLink="/lottie-files/sure.json" />
            </div>
            <h2>Are you sure?</h2>
            <p>You want to delete the Job Role?</p>
          </div>
          <div class="modalfooter">
            <MazBtn
              color="transparent"
              outline
              size="lg"
              data-bs-toggle="modal"
              href="#warnBeforeModal"
              >Cancel</MazBtn
            >
            <MazBtn
              @click="handleDeleteJobrole"
              color="black"
              size="lg"
              data-bs-toggle="modal"
              href="#warnBeforeModal"
            >
              Yes, Delete it</MazBtn
            >
          </div>
        </div>
      </div>
    </div>
    <!-- Delete job role Modal End -->
  </div>
</template>

<script>
import {
  getCompanyCandidatesCount,
  getLiveHireCount,
  inviteCandidate,
} from '~/services/candidate'
import {
  addNewDepartment,
  deleteDepartment,
  getDepartments,
} from '~/services/department'
import { deleteJob, getJobs, updateJob } from '~/services/jobs'
import { formatDate, isAuthorizedUser } from '~/services/utils'
import { checkFreeInterviewListing } from '~/services/interview'
import axios from 'axios'

definePageMeta({
  layout: 'dashboard',
})

export default {
  data() {
    return {
      email: '',
      emailError: '',
      companyId: '',
      jobId: '',
      applicantLimit: '',
      endDate: '',
      role: '',
      newDepartment: '',
      searchQuery: '',
      searchedResults: [],
      departments: null,
      switchValue: false,
      jobs: null,
      candidateCount: {},
      selectedDepartments: [],
      liveHireCount: {},
      allJobLevels: [
        'Entry-Level',
        'Junior',
        'Mid-Level',
        'Senior-Level',
        'Executive',
      ],
      isLoading: false,
      responseText: '',
      errorMesaage: '',
      addSuccess: false,
      isLoading: false,
      subscription: {},
      isNewCompany: false,
      interviewCount: 0,
      jobCount: 0,
      tabs: [
        { value: 'all', label: 'All' },
        { value: 'active', label: 'Active' },
        { value: 'draft', label: 'Draft' },
      ],
      selectedTab: 'all',
    }
  },

  watch: {
    email(newVal) {
      this.validateEmail(newVal)
    },
  },

  methods: {
    async filterJobsData(tab) {
      this.selectedTab = tab.value
    },
    formatDate,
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
    async handleAddNewDepartment() {
      try {
        if (!this.newDepartment) {
          return
        } else if (!this.subscription) {
          this.addSuccess = false
          this.errorMesaage = 'Failed to add department!'
          this.responseText = 'Upgrade to add more departments'
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
          this.newDepartment = ''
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
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
          this.responseText = ''
        }
      } catch (error) {
        this.addSuccess = false
        this.errorMesaage = 'Failed to add department!'
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
        this.responseText = ''
        console.log(error)
      }
    },

    getJobId(jobId) {
      this.jobId = jobId
    },

    async handleInviteCandidate() {
      try {
        if (this.email && !this.emailError) {
          const { message, success } = await inviteCandidate({
            candidateEmails: [this.email],
            companyId: this.companyId,
            jobId: this.jobId,
          })
          if (success) {
            this.addSuccess = true
            this.errorMesaage = 'Candidate Invited!'
            this.responseText = message
            setTimeout(() => {
              this.closeToaster()
            }, 4000)
            this.emailError = ''
            this.email = ''
          } else {
            this.addSuccess = false
            this.errorMesaage = 'Invitation Failed!'
            setTimeout(() => {
              this.closeToaster()
            }, 4000)
            this.responseText = message
            this.emailError = message
          }
        } else {
          return
        }
      } catch (error) {
        console.log(error)
      }
    },

    dismissSuccess() {
      this.email = ''
      this.emailError = ''
    },

    closeToaster() {
      this.errorMesaage = ''
    },

    clearMail() {
      this.email = ''
    },

    validateEmail(email) {
      const regex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/
      if (regex.test(email)) {
        this.emailError = ''
      } else {
        this.emailError = 'Please enter a valid email address.'
      }
    },

    handleOpenEdit(jobId, limit, endDate) {
      this.jobId = jobId
      this.applicantLimit = limit
      this.endDate = endDate
    },

    handleOpenDelete(id) {
      this.jobId = id
    },

    async handlePublishJob(isActive, jobId) {
      console.log('updating job: ', isActive)
      const { message, success } = await updateJob(jobId, {
        companyId: this.companyId,
        isActive: isActive,
      })
      if (success) {
        this.addSuccess = true
        this.errorMesaage = 'Job Role Edited!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      } else {
        this.addSuccess = false
        this.errorMesaage = 'Failed to edit Job Role!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      }
      this.jobs = await getJobs(this.companyId)
    },

    async handleEditJobrole() {
      this.isLoading = true
      const { message, success } = await updateJob(this.jobId, {
        companyId: this.companyId,
        applicantLimit: this.applicantLimit,
        endDate: new Date(this.endDate).toISOString(),
      })
      if (success) {
        this.addSuccess = true
        this.errorMesaage = 'Job Role Edited!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      } else {
        this.addSuccess = false
        this.errorMesaage = 'Failed to edit Job Role!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      }
      this.jobs = await getJobs(this.companyId)
      this.isLoading = false
    },

    async handleDeleteJobrole() {
      const { message, success } = await deleteJob(this.jobId)
      this.jobs = await getJobs(this.companyId)
      if (success) {
        this.addSuccess = true
        this.errorMesaage = 'Job Role Deleted!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      } else {
        this.addSuccess = false
        this.errorMesaage = 'Failed to delete Job Role!'
        this.responseText = message
        setTimeout(() => {
          this.closeToaster()
        }, 4000)
      }
    },

    async handleDeleteDepartment(department) {
      this.departments = await deleteDepartment(department, this.companyId)
      this.errorMesaage = 'Department Deleted!'
      this.responseText = ''
      setTimeout(() => {
        this.closeToaster()
      }, 4000)
    },

    toggleDepartmentFilter(dept) {
      const index = this.selectedDepartments.indexOf(dept)
      if (index > -1) {
        this.selectedDepartments.splice(index, 1)
      } else {
        this.selectedDepartments.push(dept)
      }
    },

    copyTextToClipboard(text) {
      this.addSuccess = true
      navigator.clipboard
        .writeText(text)
        .then(() => {
          this.errorMesaage = 'Link Copied to clipboard'
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
        })
        .catch((err) => {
          console.error('Failed to copy text: ', err)
          this.errorMesaage = err
          this.addSuccess = false
          setTimeout(() => {
            this.closeToaster()
          }, 4000)
        })
    },

    async searchCandidate() {
      const config = useRuntimeConfig()
      const apiUrl = config?.public?.apiUrl
      try {
        const res = await axios.get(
          `${apiUrl}/get-jobs/${
            this.companyId ?? ''
          }?title=${encodeURIComponent(this.searchQuery)}`,
          {
            withCredentials: true,
          }
        )
        if (res?.data?.jobs.length > 0 && this.searchQuery.length) {
          this.searchedResults = res?.data?.jobs
        } else {
          this.searchedResults = []
        }
      } catch (error) {
        console.log('error getting candidate results: ', error)
      }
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
        this.$router.push({
          path: `/jobs/create/step-1`,
        })
      }
    },
  },

  computed: {
    canAddDepartment() {
      return this.role === 'owner'
    },
    canInvite() {
      return this.email.trim() && !this.emailError.trim()
    },
    filteredJobs() {
      // Check if there are any searched results
      if (this.searchedResults.length > 0) {
        return this.searchedResults // Return searched jobs if available
      } else if (this.selectedTab === 'all') return this.jobs
      return this.jobs.filter((job) => job.status === this.selectedTab)
      // else if (this.selectedDepartments.length === 0) {
      //   return this.jobs // Return all jobs if no departments are selected
      // }
      // else {
      //   return this.jobs.filter((job) =>
      //     job.departments.some((dept) =>
      //       this.selectedDepartments.includes(dept)
      //     )
      //   ) // Filter jobs based on selected departments
      // }
    },
  },

  async mounted() {
    const userId = JSON.parse(localStorage.getItem('user'))._id
    const page = this.$route.path
    const { isAuthorized, role } = await isAuthorizedUser(userId, page)
    this.role = role

    if (!isAuthorized) {
      console.log(`Unauthorized access as role: ${role} for page ${page}`)
    } else {
      console.log(`User is authorized with role: ${role} for page ${page}`)
    }

    let sub = localStorage.getItem('sub')
    if (sub) {
      sub = JSON.parse(sub)
      this.subscription = sub
    }

    this.companyId = localStorage.getItem('companyId')
    await this.fetchInterviewListing(this.companyId)
    // this.departments = await getDepartments(this.companyId)
    this.jobs = await getJobs(this.companyId)
    this.candidateCount = await getCompanyCandidatesCount(this.companyId)
    this.liveHireCount = await getLiveHireCount(this.companyId)
    // this.closeUnlockModal()
  },
}
</script>

<style scoped>
.selected {
  background-color: black;
  color: white;
}

.date {
  color: aliceblue;
  width: 500px;
}

.jb-icon:hover {
  cursor: pointer;
}

.mini-loader {
  display: flex;
  align-items: center;
  justify-content: center;
}

.candidatePfp {
  width: 40px;
  border-radius: 100%;
}
</style>
