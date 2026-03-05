<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>

    <UnlockProModal />

    <div class="toast">
        <div class="toast-content">
            <i class="uil uil-check toast-check"></i>
            <div class="message">
                <span class="message-title">Success</span>
                <span class="message-text">Your changes has been saved</span>
            </div>
        </div>
        <i class="uil uil-multiply toast-close"></i>
        <div class="progress"></div>
    </div>

    <transition name="toast-fade">
    <div v-if="errorMesaage" class="my-custom-toast toast-error">
      <div @click="closeToaster" class='close-icon'>
        <svg width="6" height="6" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
        </svg>
      </div>
      <div class="toast-inner">
        <div class='left-icon'>
          <img v-if="addSuccess" src="/icons/toast/success.svg" alt="" />
          <img v-else src="/icons/toast/error.svg" alt="" />
        </div>
        <div>
          <h3>{{ errorMesaage }}</h3>
          <p> {{ responseText }} </p>
        </div>
      </div>
    </div>
  </transition>

  

    <div class="container-fluid">
        <div class="dash-header">
            <div class="dash-title">
                <h4>Qualified</h4>
                <h1>Candidates</h1>
            </div>
            <div class="dash-title-action">
                <div class="search-filter">
                    <div class="dropdown-search">
                        <div class="search-input">
                            <img class="search-icon" src="/assets/icons/search-icon.svg" width="10px" height="10px"
                                alt="">
                            <input class="ip-search" type="text" placeholder="Search" v-model="searchQuery"
                                @input="searchCandidate" />
                        </div>
                        <ul class="search-drop" v-if="searchedCandidates?.length && searchQuery">
                            <li v-for="result in searchedCandidates" :key="result?.candidateId._id">
                                <NuxtLink class="search-d-item"
                                    :to="`/dashboard/qualified-candidate?resultId=${result._id}`">
                                    <div class="sd-avatar">
                                        <MazAvatar size="0.7rem" square="true" :caption="result?.candidateId?.name" />
                                    </div>
                                    <div class="sd-item-text">
                                        <p>{{ result.candidateId?.name }}</p>
                                        <span>{{ result.jobId.title }}</span>
                                    </div>
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="dash-highlights">
            <div class="row">
                <NuxtLink v-if="role !== 'admin'" @click="goToNextStep()" class="col-lg-2">
                    <div class="dh-block dh-hire h-small">
                        <div class="hire-icon">
                            <img src="/assets/icons/plusBig.svg" alt="">
                        </div>
                        <div class="hire-text">
                            <h4>Hire</h4>
                            <p>New onboarding</p>
                        </div>
                        <div class="hire-msked">
                            <img src="/assets/mask-result.png" alt="">
                        </div>
                    </div>
                </NuxtLink>
                <div class="col-lg-2">
                    <div class="dh-block h-small">
                        <div class="dh-icon">
                            <img src="/assets/icons/briefcase-icon.png" alt="" />
                        </div>
                        <div class="dh-text">
                            <h1 v-if="candidateCount?.totalCandidates >= 0">{{ candidateCount?.totalCandidates }}</h1>
                            <span v-else>
                                <MazSpinner size="1.6em" color="transparent" />
                            </span>
                            <p>Total Candidates</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-2">
                    <div class="dh-block h-small">
                        <div class="dh-icon">
                            <img src="/assets/icons/human-pc.png" alt="" />
                        </div>
                        <div class="dh-text">
                            <h1 v-if="candidateCount?.qualifiedCandidates >= 0">{{ candidateCount?.qualifiedCandidates
                                }}</h1>
                            <span v-else>
                                <MazSpinner size="1.6em" color="transparent" />
                            </span>
                            <p>Qualified Candidates</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="filters filters-rs">
            <ul>
                <button class="filter-btn" data-bs-toggle="offcanvas" href="#results-drawer" role="button"
                    aria-controls="offcanvasExample">
                    <img src="/assets/icons/filter-icon.svg" alt="" width="14px">
                    Filters
                </button>
                <li v-if="selectedDepartments" v-for="(dept, index) in selectedDepartments">
                    <span :key="index" class="close" @click="removeDepartmentFilter(dept)">
                        <img src="/assets/icons/close-icon.svg" alt="" width="16px">
                    </span>
                    {{ dept }}
                </li>
                <li v-if="roleFilter">
                    <span class="close" @click="removeFilter('role')">
                        <img src="/assets/icons/close-icon.svg" alt="" width="16px">
                    </span>
                    {{ roleFilter }}
                </li>
                <li v-if="sliderMin >= 0 || sliderMax <= 10">
                    <span class="close" @click="clearRatingFilter">
                        <img src="/assets/icons/close-icon.svg" alt="" width="16px">
                    </span>
                    {{ sliderMin }}-{{ sliderMax }} Rating
                </li>
            </ul>
        </div>
        <div class="list-block">
            <div class="list-row">
                <h4 v-if="qualifiedCandidates" class="list-title"></h4>
                <span class="mini-loader" v-else>
                    <MazSpinner color="transparent" size="4em" />
                </span>
                <div class="row" v-if="filteredQualifiedCandidates?.length">
                    <UserCard v-for="(result, index) in filteredQualifiedCandidates" :key="result?.candidateId?._id"
                        :fullName="result?.candidateId?.name" :jobTitle="result?.jobId?.title" :rating="result?.rating"
                        :ratingDate="result?.ratingDate" :resultId="result?._id"
                        :profilePic="result?.candidateId?.profilePic" :index="index" />
                </div>
            </div>
        </div>

        <!-- OffCanvas Results Page -->
        <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="results-drawer"
            aria-labelledby="offcanvasExampleLabel">
            <div class="offcanvas-header">
                <h5 class="offcanvas-title" id="offcanvasExampleLabel">Filters</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body scrollable">
                <div class="off-body-inner">
                    <div class="fl-outer-block">
                        <h3 class="fl-title">Departments</h3>
                        <p class="fl-subtitle">Choice the department</p>
                        <div class="dprt-flex-2">
                            <div v-for="(dept, index) in departments">
                                <button :class="{
                                    'btn btn-rounded': true,
                                    'selected': selectedDepartments.includes(dept)
                                }" @click="toggleDepartmentSelection(dept)">
                                    {{ dept }}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="fl-outer-block">
                        <h3 class="fl-title">Rating</h3>
                        <p class="fl-subtitle">Choose your ratings</p>
                        <!-- <div class='rating-slider'>
                            <CustomMinMaxSlider :max="10" v-model:min-value="sliderMin" v-model:max-value="sliderMax"
                                @change="applyFilters" />
                        </div> -->
                        <MazSlider v-model="sliders" :labels="sliderLables" :min="0" :max="10" color="black" no-divider
                            no-cursor-anim size="1rem" />
                    </div>
                    <div class="fl-outer-block">
                        <h3 class="fl-title">Roles</h3>
                        <p class="fl-subtitle">Select Job Title</p>
                        <div v-for="(title, index) in jobTitles" class="roles-list">
                            <div :key="index" class="form-check">
                                <label class="form-check-label" for="frontend">
                                    {{ title }}
                                </label>
                                <input class="form-check-input" type="checkbox" value="Frontend Developer" id="frontend"
                                    @change="setRoleFilter(title)">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="fl-footer">
                <MazBtn color="transparent" outline @click="clearFilters">Clear all</MazBtn>
                <MazBtn color="black" data-bs-dismiss="offcanvas" @click="applyFilters">Show {{
                    filteredQualifiedCandidates.length }} profiles</MazBtn>
            </div>
        </div>
        <!-- End of OffCanvas Results Page -->
    </div>
</template>

<script>
import { getCompanyCandidatesCount, getLiveHireCount } from "~/services/candidate";
import { getQualifiedCandidateResults } from "~/services/results";
import { getDepartments } from '~/services/department';
import { getJobs } from "~/services/jobs"
import { isAuthorizedUser } from '~/services/utils';
import { checkFreeInterviewListing } from "~/services/interview";
import axios from "axios"

import UserCard from '~/components/UserCard.vue';

definePageMeta({
    layout: 'dashboard'
})

export default {
    components: {
        UserCard
    },
    data() {
        return {
            role: "",
            companyId: "",
            candidateCount: {},
            liveHireCount: {},
            qualifiedCandidates: null,
            filteredQualifiedCandidates: [],
            searchQuery: "",
            searchedCandidates: [],
            departments: [],
            selectedDepartments: [],
            roleFilter: null,
            sliderMin: 0,
            sliderMax: 10,
            allJobs: [],
            jobTitles: [],
            sliders: [0, 10],
            sliderLables: ["min", "max"],
            isLoading: false,
            subscription: {},
            errorMesaage: "",
            responseText: "",
            isNewCompany : false,
            interviewCount : 0,
            jobCount : 0
        }
    },
    watch: {
        departmentFilter() {
            this.applyFilters();
        },
        roleFilter() {
            this.applyFilters();
        },
        sliders(newVal) {
            this.sliderMin = newVal[0];
            this.sliderMax = newVal[1];
            this.applyFilters();
        },
    },
    async mounted() {
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        const page = this.$route.path
        const { isAuthorized, role } = await isAuthorizedUser(userId, page);
        this.role = role

        if (!isAuthorized) {
            console.log(`Unauthorized access as role: ${role} for page ${page}`);
        } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
        }

        let sub = localStorage.getItem("sub")
        if (sub) {
            sub = JSON.parse(sub)
            this.subscription = sub
        }

        this.companyId = localStorage.getItem("companyId")
        this.candidateCount = await getCompanyCandidatesCount(this.companyId)
        this.liveHireCount = await getLiveHireCount(this.companyId)
        this.qualifiedCandidates = await getQualifiedCandidateResults(this.companyId)
        this.filteredQualifiedCandidates = this.qualifiedCandidates
        if (role === 'owner') {
            this.departments = await getDepartments(this.companyId);
        } else {
            const companyEmployee = JSON.parse(localStorage.getItem("companyEmployee"))
            this.departments = companyEmployee.departments
        }
        await this.fetchInterviewListing(this.companyId)
        this.allJobs = await getJobs(this.companyId)
        this.jobTitles = this.allJobs?.map((job) => job.title)
    },
    methods: {

        openUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.show();
            }
        },
        closeUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.hide();
            }
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
         },
        applyFilters() {
            this.filteredQualifiedCandidates = this.qualifiedCandidates.filter(candidate => {
                let matches = true;
                if (this.roleFilter) {
                    matches = matches && candidate.jobId.title === this.roleFilter;
                }
                if (this.searchQuery) {
                    matches = matches && candidate.candidateId.name.toLowerCase().includes(this.searchQuery.toLowerCase());
                }
                if (this.sliderMin !== 0 || this.sliderMax !== 10) {
                    matches = matches && candidate.rating >= this.sliderMin && candidate.rating <= this.sliderMax;
                }
                return matches;
            });
        },
        generateQueryParams() {
            let params = "?";
            if (this.departmentFilter) {
                params += `&department=${encodeURIComponent(this.departmentFilter)}`;
            }
            if (this.roleFilter) {
                params += `&role=${encodeURIComponent(this.roleFilter)}`;
            }
            if (this.sliderMin !== 0 || this.sliderMax !== 10) {
                params += `&minRating=${encodeURIComponent(this.sliderMin)}&maxRating=${encodeURIComponent(this.sliderMax)}`;
            }
            console.log("en:params: ", params);
            return params;
        },
        toggleDepartmentSelection(department) {
            const departmentIndex = this.selectedDepartments.indexOf(department);
            if (departmentIndex !== -1) {
                this.selectedDepartments.splice(departmentIndex, 1); // Deselect
            } else {
                this.selectedDepartments.push(department); // Select
            }
        },
        removeDepartmentFilter(department) {
            const departmentIndex = this.selectedDepartments.indexOf(department);
            if (departmentIndex !== -1) {
                this.selectedDepartments.splice(departmentIndex, 1);
                this.applyFilters();
            } else {
                console.warn(`Department '${department}' is not currently selected.`);
            }
        },
        clearFilters() {
            this.selectedDepartments = [];
            this.roleFilter = null;
            this.searchQuery = "";
            this.sliderMin = 0;
            this.sliderMax = 10;
            this.sliders = [0, 10]
            this.filteredQualifiedCandidates = this.qualifiedCandidates;
        },
        setRoleFilter(role) {
            this.roleFilter = role;
        },
        removeFilter(type) {
            if (type === 'role') {
                this.roleFilter = null;
            }
            this.applyFilters();
        },
        clearRatingFilter() {
            this.sliderMin = 0;
            this.sliderMax = 10;
            this.applyFilters();
        },
        async searchCandidate() {
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.get(`${apiUrl}/get-results/${this.companyId ?? ""}?candidateName=${encodeURIComponent(this.searchQuery)}`, {
                    withCredentials: true,
                });
                const validResults = res?.data?.results.filter(result => result?.candidateId !== null && result?.isQualified);
                if (validResults.length && this.searchQuery.length) {
                    this.searchedCandidates = validResults;
                } else {
                    this.searchedCandidates = [];
                }
            } catch (error) {
                console.log("error getting candidate results: ", error);
            }
        },

        closeToaster() {
      this.errorMesaage = ""
    },

    async fetchInterviewListing() {
            try {
                const response = await checkFreeInterviewListing(this.companyId);
                this.isNewCompany = response.isNewCompany;
                this.interviewCount = response.interviewCount;
                this.jobCount = response.jobCount;

                if(this.isNewCompany && this.interviewCount >= 2) {
                    this.openUnlockModal()
                }
            } catch (error) {
                console.error('Error fetching interview listing:', error);
                return null;
            }
        },
        async goToNextStep() {
            
            if(( this.isNewCompany  && this.jobCount > 0 ) || this.isNewCompany && this.interviewCount >= 2) {
                this.openUnlockModal()
            }else{
                this.$router.push({
                path: `/choose/candidate/step-1`,
            });
            }
           
           
        }
    }
}
</script>

<style scoped>
.slider.maz-slider-track {
    background-color: "black";
}

.selected {
    background-color: black;
    color: white;
}
</style>
