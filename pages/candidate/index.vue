<template>
  <div v-if="isLoading" class='fullscreen-loader'>
    <Vue3Lottie animationLink="/lottie-files/loader.json" />
  </div>

  <!-- Video Modal -->
  <div class="modal fade videomodal " id="demoVideoModal" tabindex="-1" aria-labelledby="demoVideoModal"  ref="modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <button class='close-button' @click="hideModal">
          <svg width="15" height="15" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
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

  <div class="container-fluid">
    <div class="dash-header">
      <div class="dash-title">
        <h1>Hi {{ userName ?? "User" }}, thrilled you’ve joined us!</h1>
        <h2 v-if="candidateInterviews.length === 0">Kindly await an invitation from the company.</h2>
      </div>
    </div>
    <div class="dash-highlights">
      <h4 class="list-title">Your Interviews magic link</h4>
      <div class="row">
        <div class="col-lg-12">
          <div class='interviewcard-row'>
            <div class='interviewcard-col watch-card'>
              <NuxtLink @click="showModal" class="learn-how">
                <div class='play-icon'>
                  <svg width="7.868" height="9" viewBox="0 0 7.868 9">
                    <path
                      d="M27.639,19.8l-7-4.044a.411.411,0,0,0-.431,0,.435.435,0,0,0-.2.4v8.087a.435.435,0,0,0,.2.395.412.412,0,0,0,.216.061.434.434,0,0,0,.222-.061l7-4.044a.456.456,0,0,0,0-.79Z"
                      transform="translate(-20 -15.698)" fill="#010101" />
                  </svg>
                </div>
                <h1>Watch</h1>
                <p>
                  Learn How
                <div>Nenzy Works</div>
                </p>
              </NuxtLink>
              <img class='watch-bg' src='/assets/card-bg.png' alt='' />
            </div>

            <div class="interviewcard-col" v-for="(interview, index) in candidateInterviews"
              @click="interview?.rating !== null ? goToResult(interview?.jobId?._id, interview?.jobId?.title) : null"
              :key="index">
              <div class="logo-icon">
                <img v-if="interview?.companyIcon" :src="interview?.companyIcon" alt="Company Icon" />
                <MazAvatar v-else :caption="interview?.jobId?.uploadedBy?.name[0]" />
              </div>
              <div class="upper-row">
                <h2>{{ interview?.jobId?.uploadedBy?.name }}</h2>
                <label>{{ formatDate(interview?.updatedAt) }}</label>
              </div>
              <p>{{ interview?.jobId?.title }}</p>
              <div class="tags" v-if="interview?.rating">
                {{ interview?.rating }}/<small>10</small>
              </div>
              <MazBtn @click="goToChat(interview?.jobId?._id, interview?.candidateId)" v-if="interview?.rating == null"
                color="black" rounded right-icon="arrow-right-white">
                Start Now
              </MazBtn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie';
import { getCandidateInterview } from '~/services/interview';
import { navigateToDashboard } from '~/services/navigation';
import { formatDate, isAuthorizedUser } from '~/services/utils';

definePageMeta({
  layout: 'dashboard'
})

export default {
  data() {
    return {
      userName: '',
      userId: null,
      candidateInterviews: [],
      isLoading: false,
      videoId: 'S_yUvpp4y4c'
    };
  },

  async mounted() {

    $(this.$refs.modal).on('hide.bs.modal', this.stopVideo);
    // this.isLoading = true
    const token = Cookies.get('access_token');
    console.log("token: ", token)
    if (!token) {
      this.$router.push('/user-registration/login');
    } else {
      try {
        const currentUser = localStorage.getItem('user');
        if (currentUser) {
          const currentParsedUser = JSON.parse((currentUser && typeof currentUser === 'string') ? currentUser : '{}');
          this.userName = currentParsedUser?.name;
          this.userId = currentParsedUser?._id;

          const page = this.$route.path;
          const { isAuthorized, role } = await isAuthorizedUser(this?.userId, page);
          if (!isAuthorized) {
            console.log(`Unauthorized access as role: ${role} for page ${page}`);
            try {
              const token = Cookies.get("access_token");
              if (token) {
                navigateToDashboard(this.$router);
              }
            } catch (error) {
              console.error('Error navigating:', error);
            }
          } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
          }

          this.candidateInterviews = await getCandidateInterview(this?.userId);
        }
      } catch (error) {
        console.error('Error fetching candidate interviews:', error);
      }
    }
    // this.isLoading = false
    localStorage.removeItem("isGreeted");
    localStorage.removeItem('interviewEnded');
    localStorage.removeItem("countdownState")
    localStorage.removeItem("ended")
  },

  methods: {
    showModal(){
      $(this.$refs.modal).modal('show');
    },
    hideModal(){
      $(this.$refs.modal).modal('hide');
    },
    stopVideo(){
      this.$refs.videoIframe.src = '';
      this.$refs.videoIframe.src = this.videoUrl;
    },
    formatDate,
    goToChat(jobId, candidateId) {
      this.$router.push(`/chat?jobId=${jobId}&candidateId=${candidateId}&userName=${this?.userName}`);
    },
    goToResult(jobId, title) {
      this.$router.push(`/candidate/candidateview?jobId=${jobId}&title=${title}`)
    }
  },

  computed: {
        videoUrl(){
             return `https://www.youtube.com/embed/${this.videoId}?autoplay=0&controls=0&rel=0&modestbranding=0`
        }
    },


    beforeDestroy() {
    $(this.$refs.modal).off('hide.bs.modal', this.stopVideo)
  },
};
</script>

<style scoped>
.interviewcard-col:hover {
  cursor: pointer;
}

.learn-how {
  color: black;
}
</style>