<template>
    <section>
        <div class="container">
            <div class="row mb-4 mt-3">
                <div class="col-12">
                    <p class="subheading">Company Interview</p>
                    <h1 class="main-hading">Invitations</h1>
                </div>
            </div>
            <div class="row">
                <div class="col-12">
                    <p class="jobs-page__openings"><span>{{ invitations.length}}</span> Jobs invitations</p>
                </div>
            </div>
            <div>
                <JobCard />
                <JobCard />
                <JobCard />
            </div>

                    <div>
          <p class="jobs-page__openings"><span>{{ invitations.length }}</span> Jobs invitations</p>
          <div v-for="job in invitations" :key="job._id" class="jobs-page__card">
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

        </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
definePageMeta({
    layout: 'new-default',
});

const invitations = ref<any[]>([]);
const loading = ref(true);
const error = ref('');

// Fetch pending invitations
const fetchInvitations = async () => {
    const config = useRuntimeConfig();
    const apiUrl = config?.public?.apiUrl;
    try {
        loading.value = true;

        const res = await $fetch(`${apiUrl}/jobs/invitations/pending`, {
            method: 'POST',
            body: {
                email: 'pokharkarpankaj.work@gmail.com'
            },
            credentials: 'include',
        });

        console.log('Fetched invitations:', res);

        invitations.value = res.data;
    } catch (err) {
        error.value = 'Failed to load invitations';
        console.error(err);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchInvitations();
});

</script>

<style lang="scss" scoped>
.subheading {
    margin-bottom: 0;
    color: #503030;
    font-weight: 300;
    font-size: 1rem;
}
.main-hading  {
    margin-top: 0;
    color: #503030;
    font-size: 3rem;
    font-weight: 500;
}
.jobs-page__openings {
    font-size: 12px;
    font-weight: 400;
}

.jobs-page__openings span {
    font-size: 20px;
    margin-right: 3px;
}
</style>