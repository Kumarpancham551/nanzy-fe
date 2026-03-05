<template>
  <div v-if="isLoading" class='fullscreen-loader'>
    <Vue3Lottie animationLink="/lottie-files/loader.json" />
  </div>
  <div class="chathome-page">
    <div class="animated-circle">
      <Vue3Lottie animationLink="/lottie-files/login-circle.json" />
    </div>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container position-relative">
        <a class="navbar-brand" href="/home">
          <img src="/assets/logo.png" alt="">
        </a>
        <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
          <ul class="navbar-nav">
            <li>
              <div class="cols">
                <h1>{{ this?.interviewDetails?.duration ?? 0 }}</h1>
                <div class="right-dtls">
                  <label>MINUTES</label>
                  <p>Duration</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <h1>15</h1>
                <div class="right-dtls">
                  <label>AVERAGE</label>
                  <p>Questions</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <div class="right-dtls">
                  <label>JOB TITLE</label>
                  <p>{{ this?.interviewDetails?.jobId?.title }}</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <div class="right-dtls">
                  <label>COMPANY</label>
                  <p>{{ this?.interviewDetails?.jobId?.uploadedBy?.name }}</p>
                </div>
              </div>
            </li>
            <li>
              <div class="last-cols">
                <div class="right-dtls">
                  <div>
                    <p>Watch</p>
                    <label>Our walkthrough</label>
                  </div>
                  <div class="watch-icon">
                    <span><img src="/assets/icons/play-icon-small.svg" alt=""></span>
                    <img src="/assets/watch-video.png" alt="">
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
            aria-label="Toggle navigation">
            <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
                fill="black" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
    <div class="chatmiddle-section">
      <div class="chatmiddle-section-inner">
        <img class='user-line' src="/assets/line.png" alt="" />
        <div class="left-img">
          <div class='tags tag1'>Product Designer</div>
          <div class='tags tag2'>Software Developer</div>
          <div class='tags tag3'>Sales Manager</div>
          <div class='tags tag4'>Sales Manager</div>
          <div class='tags tag5'>+56k Jobs Title</div>
          <img src="/assets/login-user.png" />
          <!-- <MazBtn class='hire-btn' color='white'>Hire Me <img src='/assets/arrow-right.svg' alt=''></MazBtn> -->
        </div>
        <div class="right-dtl">
          <p data-aos="fade-up" data-aos-duration="800">Welcome {{ this?.userName ?? "User" }}! <span>I’m Nenzy,</span>
          </p>
          <h1 data-aos="fade-up" data-aos-duration="900">
            Your digital <span>{{ jobTitle }}</span> <br /> interviewer at <span>
              {{ companyName }}</span>
          </h1>
          <div data-aos="fade-up" class="inter-btn" data-aos-duration="1000">
            <MazBtn @click="proceedToChatInterview" class="px-4" size="md" color="black" right-icon="arrow-right-white"
              rounded>
              Get Started with text chat
            </MazBtn>
            <MazBtn @click="proceedToInterview" class="px-4" size="md" color="black" right-icon="arrow-right-white"
              rounded>
              Get Started with voice chat
            </MazBtn>
          </div>
        </div>
      </div>
      <div class='footer-text'>
        <div class='container'>
          © Powered <span>by Nenzy.ai</span>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import TagCloud from 'TagCloud';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Cookies from 'js-cookie';
// import { Vue3Lottie } from 'vue3-lottie';
import { getInterviewDetails, updateInterviewStatus } from '~/services/interview';
import { isAuthorizedUser } from '~/services/utils';

definePageMeta({
  layout: 'chat'
})

export default {
  data() {
    return {
      jobId: this.$route.query.jobId ?? "",
      candidateId: this.$route.query.candidateId ?? "",
      companyId: "",
      userName: this.$route.query.userName ?? "",
      interviewDetails: {},
      companyName: "",
      jobTitle: "",
      isLoading: false,
      deviceType: 'unknown',
      browserName: 'unknown',
      cameraPermission: 'unknown',
      microphonePermission: 'unknown',
    };
  },

  computed: {
    allPermissionsGranted() {
      return this.cameraPermission === 'granted' && this.microphonePermission === 'granted';
    },
  },

  methods: {
    proceedToInterview() {
      if (this.allPermissionsGranted) {
        this.handleUpdateInterviewStatus()
        this.$router.push(`/chat/voicecall?jobId=${this.jobId}&candidateId=${this.candidateId}&companyId=${this.companyId}&userName=${this.userName}&name=${this.companyName}&title=${this.jobTitle}`);
      } else {
        alert('Please grant all necessary permissions before proceeding.');
        this.checkPermissions()
      }
    },

    proceedToChatInterview() {
      this.handleUpdateInterviewStatus()
      this.$router.push(`/chat/messages?jobId=${this.jobId}&candidateId=${this.candidateId}&name=${this.companyName}&title=${this.jobTitle}`)
    },

    async handleUpdateInterviewStatus() {
      await updateInterviewStatus(this.interviewDetails?._id, true)
    },

    detectEnvironment() {
      // Detect device type and browser env
      if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        this.deviceType = 'mobile';
      } else {
        this.deviceType = 'desktop';
      }
      const userAgent = navigator.userAgent;
      if (userAgent.match(/chrome|chromium|crios/i)) {
        this.browserName = 'Chrome';
      } else if (userAgent.match(/firefox|fxios/i)) {
        this.browserName = 'Firefox';
      } else if (userAgent.match(/safari/i)) {
        this.browserName = 'Safari';
      } else if (userAgent.match(/opr\//i)) {
        this.browserName = 'Opera';
      } else if (userAgent.match(/edg/i)) {
        this.browserName = 'Edge';
      } else {
        this.browserName = 'Unknown';
      }
    },

    async checkPermissions() {
      this.detectEnvironment();

      if (this.deviceType === 'mobile') {
        await this.checkMobilePermissions();
      } else {
        await this.checkDesktopPermissions();
      }

      if (this.allPermissionsGranted) {
        console.log('All permissions granted successfully!');
      } else {
        alert('Please grant all necessary permissions to continue.');
      }
    },

    async checkMobilePermissions() {
      if ('permissions' in navigator) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          this.cameraPermission = 'granted';
          this.microphonePermission = 'granted';
          stream.getTracks().forEach(track => track.stop());

          // For iOS Safari, we need to actually request the permissions
          if (this.browserName === 'Safari' && this.deviceType === 'mobile') {
            await this.requestIOSPermissions();
          }
        } catch (error) {
          console.error('Error querying permissions:', error);
          // Fallback to getUserMedia for browsers that don't support permissions API
          await this.fallbackGetUserMedia();
        }
      } else {
        // Fallback for browsers without permissions API
        await this.fallbackGetUserMedia();
      }
    },

    async checkDesktopPermissions() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        this.cameraPermission = 'granted';
        this.microphonePermission = 'granted';
        stream.getTracks().forEach(track => track.stop());
      } catch (error) {
        console.error('Error accessing media devices:', error);
        this.cameraPermission = 'denied';
        this.microphonePermission = 'denied';
      }
    },

    async requestIOSPermissions() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        this.cameraPermission = 'granted';
        this.microphonePermission = 'granted';
        stream.getTracks().forEach(track => track.stop());
      } catch (error) {
        console.error('Error requesting iOS permissions:', error);
        this.cameraPermission = 'denied';
        this.microphonePermission = 'denied';
      }
    },

    async fallbackGetUserMedia() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        this.cameraPermission = 'granted';
        this.microphonePermission = 'granted';
        stream.getTracks().forEach(track => track.stop());
      } catch (error) {
        console.error('Error in fallback getUserMedia:', error);
        this.cameraPermission = 'denied';
        this.microphonePermission = 'denied';
      }
    },
  },

  async mounted() {
    AOS.init();

    const myTags = ['Software Engineer', 'Sales Manager', 'UI/UX Designer', 'Video Editor', 'Digital Marketer', 'HR Generalist', 'Project Manager', 'Graphic Designer', 'Waiter/Waitress', 'Chef', 'Security Guard', 'Cleaner', 'Accountant', 'Teacher', 'Nurse'];

    var tagCloud = TagCloud('.contentTag', myTags, {
      radius: 250,
      maxSpeed: 'normal',
      initSpeed: 'normal',
      direction: 135,
      keep: true

    });

    this.isLoading = true
    const token = Cookies.get('access_token');
    if (!token) {
      this.$router.push('/user-registration/login');
    } else {
      try {
        const currentUser = localStorage.getItem('user');
        if (currentUser) {
          this.checkPermissions()
          const currentParsedUser = JSON.parse((currentUser && typeof currentUser === 'string') ? currentUser : '{}');
          this.userName = currentParsedUser?.name;
          this.userId = currentParsedUser?._id;

          const page = this.$route.path;
          const { isAuthorized, role } = await isAuthorizedUser(this?.userId, page);
          if (!isAuthorized) {
            console.log(`Unauthorized access as role: ${role} for page ${page}`);
            this.$router.replace('/candidate');
          } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
          }
          this.jobId = this.$route.query.jobId ?? ""
          this.candidateId = this.$route.query.candidateId ?? ""
          this.interviewDetails = await getInterviewDetails(this.jobId, this.candidateId);
          this.jobTitle = this?.interviewDetails?.jobId?.title
          this.companyName = this?.interviewDetails?.jobId?.uploadedBy?.name
          this.companyId = this.interviewDetails?.jobId?.uploadedBy?._id
          localStorage.removeItem("ended")
        }
      } catch (error) {
        console.error('Error fetching candidate interviews:', error);
      } finally {
      }
    }
    this.isLoading = false
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    window.removeEventListener("beforeunload", this.handleBeforeUnload);
    window.removeEventListener("blur", this.handleWindowBlur);
  },
}
</script>


<style>
.inter-btn {
  display: flex;
  gap: 10px;
  flex-direction: column;
}
</style>
