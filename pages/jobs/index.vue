<template>
  <!-- Main Jobs Content -->
  <div class='container'>
    <div class="jobs-page">
    <!-- Search container -->
    <!-- <div class="jobs-page__search">
      <div class="jobs-page__avatar-container">
        <img
          src="/assets/login-user.png"
          alt="AI Assistant"
          class="jobs-page__avatar"
          loading="lazy"
        />
        <div class="jobs-page__intro">
          <p class="jobs-page__intro-line1">
            Hi <img src="/assets/icons/hand-wave.png" alt="hand wave icon" /> <span>I'm Nenzy,</span> your AI Interviewer
          </p>
          <p class="jobs-page__intro-line2">Get hired faster with me</p>
        </div>
      </div>
      <JobCreationTitleInput
        v-model="selectedJobTitle"
        :show-right-icon="true"
        placeholder="Search by job"
        @enter="applyFilters"
        @search="applyFilters"
        class="jobsearch-main"
      />
    </div> -->

    <Search />

    <!-- Filter tags and button -->
    <div class="filters filters-rs filter-row mt-4">
      <ul class="filter-tags">
        <button class="filter-btn" data-bs-toggle="offcanvas" href="#filters-drawer" role="button">
          <img src="/assets/icons/filter-icon.svg" alt="Filter" width="14px" />
          Filters
        </button>
        <!-- Search by country / city -->
        <JobCreationLocationSearch
          class='search-job-drop'
          mode="both"
          v-model="selectedLocation"
          placeholder="City / Country"
        />
        
        <li v-for="(filter, index) in activeFilters" :key="index" class="filter-tag">
          {{ filter.value }}
          <span class="close" @click="removeFilter(filter.type, filter.value)">
            <img src="/assets/icons/close-icon.svg" alt="Remove" width="16px" />
          </span>
        </li>
      </ul>
      <div class='postjob-btn'>
        <NuxtLink to="/user-registration/login">
          <MazBtn color='black' outline>
            <svg width="18" height="18" viewBox="0 0 21 21">
              <path d="M11 10H21V11H11V21H10V11H0V10H10V0H11V10Z" />
            </svg>
            Post New Job
          </MazBtn>
        </NuxtLink>
      </div>
    </div>

    <!-- Jobs listing with proper loading states -->
    <div class="jobs-page__list">
      <template v-if="pending">
        <div class="jobs-page__skeleton">
          <!-- Skeleton loading placeholders -->
          <div v-for="n in 3" :key="n" class="jobs-page__skeleton-card"></div>
        </div>
      </template>

      <template v-else-if="error">
        <div class="jobs-page__error">
          <p class="jobs-page__error-message">Failed to load jobs. Please try again.</p>
          <button @click="refreshJobs" class="jobs-page__error-button">
            Retry
          </button>
        </div>
      </template>

      <template v-else>
        <div v-if="filteredJobs.length === 0" class="jobs-page__empty">
          No jobs found matching your criteria
        </div>
        <div v-else>
          <p class="jobs-page__openings"><span>{{ pagination.total }}</span> Jobs opening</p>
          <div v-for="job in filteredJobs" :key="job._id" class="jobs-page__card">
            <div class="job-card">
              <div class='card-left'>
                <div class="job-card__header">
                  <div class="job-card__company-logo" v-if="job.companyLogo">
                    <img :src="job.companyLogo" :alt="job.companyName" />
                    <span class="job-card__company-name">{{ job.companyId?.name }}</span>
                  </div>
                  <div class="job-card__company-logo">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgqhB3HC4-MpEPQ9mOMXQ6JlQg2koqsi4ImA&s" :alt="job.companyName || 'Default Company'" />
                    <span class="job-card__company-name">{{ job.companyId?.name }}</span>
                  </div>
                </div>

                <div>
                  <!-- Badges -->
                  <div class="job-card__badge-container">
                    <p class="n-badge" :style="{ '--badge-bg': getDateInfo(job.publishedAt).color }">{{ getDateInfo(job.publishedAt).text }}</p>

                  </div>
                  <!-- Job Details -->
                  <h3 class="jobs-page__card-title">{{ job.contentId.title }}</h3>
                  <p class="jobs-page__card-details">{{ `${formatLocation(job.location)} / ${job.workType} / ${job.workSchedule} / ${job.experienceLevel}` }}</p>
                </div>
              </div>

              <!-- Footer with Actions -->
              <div class="job-card__footer">
                <p v-if="job.salary" class="job-card__salary">{{ formatSalary(job.salary) }}</p>
                <div class="job-card__actions">
                  <MazBtn size="sm" color="black" outline @click="viewJob(job)" rounded>View Job</MazBtn>
                  <MazBtn right-icon="arrow-right-white" size="sm" color="black" @click="viewJob(job)" rounded>
                    Start Interview
                    <!-- <MazIcon name="arrow-right" right /> -->
                  </MazBtn>
                </div>
              </div>

              <div class="job-mobile-details">
                <ul>
                  <li><div>{{ `${formatLocation(job.location)}` }}</div> <label>Location</label></li>
                  <li><div>{{ `${job.workType}` }}</div> <label>Work</label></li>
                  <li><div>{{ `${job.workSchedule}` }}</div> <label>Job</label></li>
                  <li><div>{{ `${job.experienceLevel}` }}</div> <label>Experience</label></li>
                </ul>
              </div>

            </div>
          </div>

          <div v-if="pagination" class="jobs-page__pagination">
            <MazPagination
              v-model="currentPage"
              :results-size="pagination.total"
              :total-pages="pagination.pages"
              active-color="black"
              @update:model-value="handlePageChange"
              size="sm"
            />
          </div>
        </div>
      </template>
    </div>

    <!-- Filter Drawer -->
    <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="filters-drawer">
      <div class="offcanvas-header">
        <h5 class="offcanvas-title">Filters</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <!-- Work Type Filter -->
        <MultiSelectButtonGroup
          :options="workTypes"
          v-model="filters.workType"
          label="Work Type"
          subtitle="Choose the work type"
        />

        <MultiSelectButtonGroup
          :options="workSchedules"
          v-model="filters.workSchedule"
          label="Work Schedule"
          subtitle="Choose the schedule"
        />

        <!-- Sorting Filter -->
        <div class="filter-group">
          <h3 class="fl-title">Sorting</h3>
          <p class="fl-subtitle">Sort by jobs posted</p>
          <div class="filter-options">
            <label
              v-for="sort in sortOptions"
              :key="sort.value"
              class="form-check"
              :for="`sort-${sort.value}`"
            >
              <span class="form-check-label">{{ sort.label }}</span>
              <input
                class="form-check-input"
                type="radio"
                :id="`sort-${sort.value}`"
                :value="sort.value"
                v-model="filters.sortBy"
              />
            </label>
          </div>
        </div>
      </div>
      <div class="fl-footer">
        <MazBtn color="transparent" outline @click="clearFilters">Clear all</MazBtn>
        <MazBtn color="black" data-bs-dismiss="offcanvas" @click="applyFilters" class="footer-apply">Apply Filter</MazBtn>
      </div>
    </div>
  </div>
  </div>
</template>

<script lang="ts" setup>
import { getPublicJobs } from '~/services/jobService';
import { formatSalary, formatLocation, getDateInfo } from '~/utils/formatUtils';

definePageMeta({
  layout: 'new-default',
  title: 'Nenzy.ai - Job Market | Job Search & Instant Interviews',
  meta: [
    {
      name: 'keywords',
      content: 'AI job market, virtual job interviews, job search platform, AI job matching, instant interviews, automated job interviews, career opportunities, job seeker platform, digital recruitment, remote job search, smart hiring process, AI-driven job matching, job application automation'
    },
    {
      name: 'description',
      content: 'Explore the Nenzy.ai Job Market. Access AI-powered job search, schedule instant virtual interviews, and connect with top employers for the best career opportunities. Simplify your job search with smart AI-driven solutions.'
    }
  ]
});

// Filter options
const workTypes = ['Onsite', 'Remote', 'Hybrid'];
const workSchedules = ['Full-time', 'Part-time', 'Freelance'];

const sortOptions = [
  { value: '24h', label: 'Last 24 hours' },
  { value: 'week', label: 'Last week' },
  { value: 'month', label: 'Last month' }
];

// Reactive state
const selectedJobTitle = ref(null);
const selectedLocation = ref('');
const filters = reactive({
  workType: [],
  workSchedule: [],
  sortBy: null,
});
const activeFilters = ref([]);
const currentPage = ref(1);

// Helper function to check if filter should be included in API call
const shouldIncludeFilter = (filterValues: string[], allOptions: string[]) => {
  return filterValues.length > 0 && filterValues.length < allOptions.length;
};

const { data: apiResponse, pending, error, refresh: refreshJobs } = useAsyncData(
  'public-jobs',
  async () => {
    try {
      const response = await getPublicJobs({
        jobTitle: selectedJobTitle.value?._id || '',
        location: selectedLocation.value ? {
          type: selectedLocation.value.type,
          name: selectedLocation.value.name
        } : undefined,
        workType: shouldIncludeFilter(filters.workType, workTypes) ? filters.workType : undefined,
        workSchedule: shouldIncludeFilter(filters.workSchedule, workSchedules) ? filters.workSchedule : undefined,
        timeRange: filters.sortBy || 'any',
        page: currentPage.value,
      });

      if (!response.success) {
        throw createError({
          statusCode: 500,
          message: response.error || 'Failed to fetch jobs',
        });
      }
      return response;
    } catch (err) {
      throw createError({
        statusCode: err.statusCode || 500,
        message: err.message || 'Failed to fetch public jobs',
      });
    }
  },
  {
    server: true,
    lazy: true,
    default: () => ({ data: [], pagination: null, success: false }),
  }
);

// Extract data from API response
const jobs = computed(() => apiResponse.value?.data || []);
const filteredJobs = computed(() => jobs.value);
const pagination = computed(() => ({
  ...(apiResponse.value?.pagination || {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  }),
  pages: apiResponse.value?.pagination?.totalPages ||
    Math.ceil((apiResponse.value?.pagination?.total || 0) / 10),
}));

const handlePageChange = async (newPage) => {
  currentPage.value = newPage;
  refreshJobs();
};

// Filter methods
const updateActiveFilters = () => {
  activeFilters.value = [];

  if (filters.workType && filters.workType.length > 0) {
    const selectedTypes = workTypes.filter((t) => filters.workType.includes(t));
    selectedTypes.forEach((type) => {
      activeFilters.value.push({
        type: 'workType',
        value: type,
      });
    });
  }

  if (filters.workSchedule && filters.workSchedule.length > 0) {
    const selectedTypes = workSchedules.filter((t) => filters.workSchedule.includes(t));
    selectedTypes.forEach((type) => {
      activeFilters.value.push({
        type: 'workSchedule',
        value: type,
      });
    });
  }

  if (filters.sortBy) {
    const sort = sortOptions.find((s) => s.value === filters.sortBy);
    if (sort) {
      activeFilters.value.push({
        type: 'sortBy',
        value: sort.label,
      });
    }
  }
};

const applyFilters = () => {
  currentPage.value = 1; // Reset to first page when filters change
  updateActiveFilters();
  refreshJobs();
};

const clearFilters = () => {
  selectedJobTitle.value = null;
  selectedLocation.value = '';
  filters.workType = [];
  filters.workSchedule = [];
  filters.sortBy = null;
  currentPage.value = 1;
  activeFilters.value = [];
  refreshJobs();
};

const removeFilter = (type: string, value?: string) => {
  switch (type) {
    case 'workType':
      if (value) {
        filters.workType = filters.workType.filter((v) => v !== value);
      } else {
        filters.workType = [];
      }
      break;
    case 'workSchedule':
      if (value) {
        filters.workSchedule = filters.workSchedule.filter((v) => v !== value);
      } else {
        filters.workSchedule = [];
      }
      break;
    case 'sortBy':
      filters.sortBy = null;
      break;
  }
  updateActiveFilters();
  refreshJobs();
};

// Watch for location changes
watch(selectedLocation, (newLocation) => {
  currentPage.value = 1;
  refreshJobs();
}, { deep: true });

// Method to view job details
const viewJob = async (job: any) => {
  await navigateTo(`/jobs/${job._id}`)
}

const startInterview = async (job: any) => {
  // Check if user is logged in


  await navigateTo(`/jobs/${job._id}/live-interview`)
}

</script>

<style lang="scss">
.jobs-page {
.filter-row {
  display: flex;
  justify-content: space-between;
  width: 100%;
  @media screen and (max-width:768px) {
      flex-wrap: wrap;
      overflow:initial;
    }
  @media screen and (max-width:576px) {
    margin-bottom: 0;
    padding-bottom: 0;
  }
  .filter-tags {
    width: 100%;
    @media screen and (max-width:768px) {
      flex-wrap: wrap;
      overflow:initial;
    }
  }
  @media screen and (max-width:576px) {
    display: block;
  }
}

.jobsearch-main {
  margin-top: -1rem;
}

.filter-tags .m-input {
  height: 40px !important;
  min-height: 40px !important;
  max-height: 40px !important;
  box-shadow: none;
    border-radius: 40px;
    .m-input-wrapper {
      border-radius: 40px;
      box-shadow: none;
      .m-input-input{
        padding: 10px  15px !important;
        font-size: 14px;
        height: 20px;
  }
  }
}

li.filter-tag {
  height: 40px !important;
  display: flex;
  align-items: center;
  justify-content: center;
}

.postjob-btn {
  margin-left: auto;
  @media screen and (max-width:576px) {
    width: 100%;
    text-align: right; 
    margin-top: 1rem;
  }
  .m-btn {
  border-radius: 10px !important;
  white-space: nowrap;

  @media screen and (max-width:576px) {
    padding: 0 !important;
    border-width:0 0 1px 0 !important;
    border-radius: 0 !important;
  }

  svg {
    fill: #010101;
    transparent: 0.1s;
    margin-right: 6px !important;
    @media screen and (max-width:576px) {
      width: 15px;
      margin-right: 3px !important;
    }
  }

  &.--transparent {
      font-weight: 400;
      margin-left: 1rem;

      span {
          padding: 5px 0;
      }
  }
  &:hover {
     svg {
        fill: #FFFFFF;
  }
  }
}
}

.search-job-drop {
  .n-input-data {
    text-align: center;
  }
}

.jobs-page__search {
  margin: auto;
  width: 100%;
  max-width: 525px;
  padding-top: 8rem;
  @media screen and (max-width:991px) {
    padding-top: 5rem;
  }
}

.jobs-page__avatar-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.jobs-page__search {
  .chs-input {
    .search-button {
          right: 14px;
    }
    .m-input {
        height: 60px !important;
        min-height: 60px !important;
        box-shadow: none !important;
      .m-input-wrapper {
        background-color: rgba(255, 255, 255, 0.6) !important;
        box-shadow: 0px 23px 18px 0px #0000000D;
        border-radius: 10px;
        .m-input-wrapper-right {
          padding: 0 !important;
        }
        .m-input-wrapper-input {
          .m-input-input {
          }
        }
      }
    }
  }
}


.jobs-page__avatar {
  width: 100%;
  max-width: 160px;
  height: auto;
      margin-bottom: -10px;
    margin-left: -30px;
}

.jobs-page__intro {
  color: #503030;
}

.jobs-page__intro-line1 {
  font-weight: 300;
  font-size: 20px;
  @media screen and (max-width:576px) {
    font-size: 16px;
    margin-bottom: 0;
  }
}

.jobs-page__intro-line1 span {
  font-weight: 500;
}

.jobs-page__intro-line2 {
  font-weight: 500;
  font-size: 60px;
  line-height: 63px;
  letter-spacing: -0.08em;
  @media screen and (max-width:576px) {
    font-size: 40px;
    max-width: 260px;
  }
}

.jobs-page__skeleton {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.job-mobile-details {
  @media screen and (min-width:577px) {
    display: none;
  }
  ul{
    list-style-type: none;
    margin-top: 1rem;
    li {
      border-bottom: 1px solid #D5D2D1;
      display: flex;
      padding: 6px 0;
      font-size: 14px;
      justify-content: space-between;
      color: #010101;
      font-weight: 400;
      &:last-child {
        border: 0;
      }
      label {
        color: #696767;
      }
    }
  }
}

.jobs-page__skeleton-card {
  height: 120px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  border-radius: 8px;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.jobs-page__error {
  text-align: center;
  padding: 2rem;
  color: #ff4d4f;
}

.jobs-page__error-message {
  margin-bottom: 1rem;
}

.jobs-page__error-button {
  padding: 0.5rem 1rem;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.jobs-page__empty {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.jobs-page__openings {
  font-size: 12px;
  font-weight: 400;
}

.jobs-page__openings span {
  font-size: 20px;
  margin-right: 3px;
}

.jobs-page__card {
  padding: 20px;
  margin-bottom: 15px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.56);
  border: 1px solid #FFFFFF;
  border-radius: 13px;

}

.jobs-page__card .job-card{
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media screen and (max-width:991px) {
    display: block;
  }
}

.card-left {
  display: flex;
   align-items: center;
   gap: 25px;
   @media screen and (max-width:576px) {
    width: 100%;
    display: block;
  }
}

.card-left .job-card__company-logo{
  background: #FFFFFF;
  width: 100%;
  width: 130px;
  max-width: 130px;
  min-height: 150px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
  @media screen and (max-width:576px) {
    max-width: 100%;
    width: 100%;
    min-width: 100%;
    margin-bottom: 1rem;
  }
  img {
    max-width: 60px;
  }
  span {
    font-weight: 400;
    font-size: 16px;
    color: var(--text-gray)
  }
}

.jobs-page__card-title {
  margin-bottom: 1rem;
  font-size: 28px;
  color: #333;
}

.jobs-page__card-details {
  color: #666;
  font-size: 15px;
  margin-bottom: 15px;
  font-weight: 500;
  @media screen and (max-width:576px) {
    display: none;
  }
}

.n-badge {
  min-width: 51px;
  height: 20px;
  border-radius: 74px;
  background-color: var(--badge-bg, #FFE9E3); /* Fallback to original color */
  font-size: 10px;
  font-weight: 300;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.job-card__salary {
  text-align: right;
  font-size: 18px;
  font-weight: 400;
}

.job-card__actions {
  display: flex;
  gap: 10px;
  margin-top: 1.5rem;
   @media screen and (max-width:576px) {
    display: block;
    margin-top: 0.5rem;
  }
  .m-btn {
    padding: .625rem 1.2rem !important;
    @media screen and (max-width:576px) {
      width: 100%;
      margin-top: 0.6rem;
      padding: .825rem 1rem !important;
    }
  }

}

.jobs-page__pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 30px;
}

.jobs-page__pagination-button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.jobs-page__pagination-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.jobs-page__pagination-info {
  font-size: 14px;
  color: #666;
}

::v-deep(.form-section .m-radio-buttons__items) {
  width: 100px;
  height: 46px;
  border-radius: 74px;
  background: #FFFFFF;
  /* box-shadow: 0px 13px 5px 0px #00000007; */
  font-weight: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 300;
  font-size: 14px;
  border: 1px solid #CECECE;
}

::v-deep(.form-section .--is-selected) {
  /* border: 3px solid #FFFFFF; */
  color: white !important;
}

::v-deep(.experience-section .--is-selected) {
  background-color: #FFF3DB !important; /* warm yellow */
}

::v-deep(.work-type-section .--is-selected) {
  background-color: #FFE9E3 !important; /* light red */
}

::v-deep(.work-schedule-section .--is-selected) {
  background-color: black !important; /* light blue */
}
.footer-apply {
  padding-left: 30px;
  padding-right: 30px;
}

::v-deep(.jobs-page__search .m-input-wrapper) {
  border-radius: 10px !important; /* light blue */
}

.form-check {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  width: 100%;
  border-bottom: 1px solid #CECECE;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.form-check:hover {
  background-color: #f9f9f9;
}

.form-check-input {
  appearance: none;
  width: 20px;
  height: 20px;
  border: 1px solid #010101;
  border-radius: 4px;
  position: relative;
  cursor: pointer;
  outline: none;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-check-input:checked {
  background-color: #E2F2F6;
  border-color: #010101;
}

.form-check-input:checked::after {
  content: '✔';
  font-size: 8px;
  color: #010101;
}

.form-check-label {
  flex: 1;
  font-size: 16px;
  font-weight: 400;
  color: #010101; 
}

/* Mobile styles */
@media (max-width: 768px) {
  .jobs-page__search {
    max-width: 100%;
  }

  .jobs-page__avatar {
    max-width: 120px;
  }

  .jobs-page__intro-line2 {
    font-size: 36px;
    line-height: 1.2;
  }

  .jobs-page__card {
    padding: 15px;
  }

  .jobs-page__pagination {
    flex-direction: column;
    gap: 10px;
  }

  .jobs-page__pagination-button {
    width: 100%;
    max-width: 200px;
  }
}
}
</style>