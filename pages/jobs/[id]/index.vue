<template>
  <div class="container">
    <CustomToast />
    <!-- Header -->
    <div class="header">
      <div class="left">
        <div class="left-row-1">
          <NuxtLink to="/jobs">
            <MazBtn class="seeall-job-btn" color="transparent" left-icon="arrow-left-black">
              See all jobs
            </MazBtn>
          </NuxtLink>

          <div class="company-icon">
            <img src="/assets/google.png" alt="" />
          </div>
          <label>{{ jobDetails?.companyId?.name }}</label>
        </div>

        <div class="left-row-2">
          <h1 class="job-title">
            {{ parsedContent.jobTitle || jobContent.title || jobDetails.jobTitleId?.title }}
          </h1>
        </div>

        <p class="work-details">
          {{ workDetails }}
        </p>

        <!-- Video Section with Card -->
        <div class="video-section">
          <div class="video-container">
            <div class="video-overlay">
              <div class="video-tags">
                <span class="video-tag">
                  <MazSwitch class="custom-switch" v-model="mediaAccessEnabled" />
                  Mic & Camera Access
                </span>
              </div>
            </div>
            <div class="video-wrapper">
              <video class="video-placeholder" autoplay>
                <source src="/assets/nenzy-intervie-video.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          <div class="interview-card">
            <div class="candidate-photo">
              <video
                v-if="mediaAccessEnabled"
                ref="cameraFeed"
                autoplay 
                playsinline
                class="camera-feed"
              ></video>
              <template v-else>
                <img
                  v-if="userProfileImage"
                  :src="userProfileImage"
                  alt="Candidate"
                  class="header__profile-image"
                />
                <div
                  v-else
                  class="header__profile-initials fallback-avatar candidate-initials"
                >
                  {{ userInitials }}
                </div>
              </template>
            </div>
            <div>
              <div class="interview-date">
                <span class="n-badge">25 MIN</span>
                <span class="date-separator">·</span>
                <span class="n-badge" style="--badge-bg: #D6E6FF">10TH MAY</span>
              </div>
              <h3 class="interview-heading">Ready <br /> to join?</h3>
              <MazBtn right-icon="arrow-right-white" class="interview-btn" color="black" @click="handleInterviewStart">
                Start Interview
              </MazBtn>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div class="candidate-details-row">

      <!-- Content -->
      <div class="content">
        <div class="company-details">
          <h2 class="company-details-title">About {{ jobDetails?.companyId?.name }}</h2>
          <p class="company-details-subtitle">{{ jobDetails?.companyId?.description }}</p>
        </div>

        <!-- Cards -->
      <div class="card-row">
        <InfoCard
          :title="jobDetails?.companyId?.name" 
          iconBg="#F5F5F5"
        >
          <template #icon>
            <img src="/assets/icons/human-pc.png" alt="" />
          </template>
        </InfoCard>

        <InfoCard :title="jobDetails.workType" subtitle="Work type" iconBg="#FFE9E3">
          <template #icon>
            <img src="/assets/icons/human-pc.png" alt="" />
          </template>
        </InfoCard>

        <InfoCard :title="jobDetails.workSchedule" subtitle="Work Schedule" iconBg="#D6E6FF">
          <template #icon>
            <img src="/assets/icons/help-icon.png" alt="" />
          </template>
        </InfoCard>

        <InfoCard :title="jobDetails.experienceLevel" subtitle="Experience" iconBg="#F6E2F5">
          <template #icon>
            <img src="/assets/icons/briefcase-icon.png" alt="" />
          </template>
        </InfoCard>
      </div>

        <!-- Job sections including Role overview -->
        <div 
          v-for="section in parsedContent.sections" 
          :key="section.title" 
          :class="['job-section', section.title.toLowerCase().replace(/\s+/g, '-')]"
        >
          <h3 class="section-title">{{ section.title }}</h3>
          <!-- Paragraph Type -->
          <div v-if="section.type === 'paragraph'" class="paragraph-content">
            <p>{{ section.items[0] || '' }}</p>
          </div>
          
          <!-- Bullet Type -->
          <div v-else-if="section.type === 'bullets'" class="bullet-content">
            <ul class="bullet-list">
              <li v-for="(item, index) in section.items" :key="index" class="bullet-item">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <ResumeComponent />
  </div>

  <MazDialog class="resume-upload-modal" v-model="isOpen" width="410px" #header="{ close }">
    <button class="modal-close-btn"  @click="close">
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M9.94765 9.33599L6.46366 5.85199L9.94765 2.36798C9.98284 2.33454 10.0109 2.29429 10.03 2.24968C10.0492 2.20507 10.059 2.15703 10.059 2.10849C10.059 2.05994 10.0492 2.0119 10.03 1.96729C10.0109 1.92268 9.98284 1.88243 9.94765 1.84899L8.89765 0.798988L5.15466 4.54199L1.39967 0.786987L0.349655 1.83699C0.314466 1.87043 0.28645 1.91068 0.267303 1.95529C0.248157 1.9999 0.238281 2.04794 0.238281 2.09649C0.238281 2.14503 0.248157 2.19307 0.267303 2.23768C0.28645 2.28229 0.314466 2.32254 0.349655 2.35599L3.83366 5.83998L0.362656 9.33998C0.327467 9.37343 0.299451 9.41368 0.280304 9.45829C0.261157 9.5029 0.251282 9.55094 0.251282 9.59949C0.251282 9.64803 0.261157 9.69607 0.280304 9.74068C0.299451 9.78529 0.327467 9.82554 0.362656 9.85899L1.41267 10.909L5.15566 7.16599L8.91065 10.921L9.96066 9.87099C10.0275 9.79798 10.0635 9.70201 10.0613 9.60308C10.059 9.50415 10.0187 9.4099 9.94866 9.33998L9.94765 9.33599Z" fill="#010101"/>
      </svg>
    </button>
    <div class="resume-inner-modal">
      <h2 class="modal-title">Upload Your Resume</h2>
        <p class="modal-description">
          Nenzy will create your profile from the resume and showcase it to employers to help you get hired faster.
        </p>
        
        <div class="upload-area" @click="triggerFileInput" @dragover.prevent="onDragOver" @dragleave.prevent="onDragLeave" @drop.prevent="onDrop" :class="{ 'drag-over': isDragging }">
          <div class="upload-icon">
            <img src="/icons/upload-icon.png" alt="Upload Icon" />
          </div>
          <input 
            type="file" 
            ref="fileInput" 
            class="file-input" 
            accept=".pdf,.doc,.docx" 
            @change="handleFileUpload"
          >
          <MazBtn color="black" outline class="upload-btn">Upload</MazBtn>
          <p v-if="selectedFile" class="selected-file">{{ selectedFile.name }}</p>
        </div>
        
        <div class="visibility-option">
          <MazSwitch v-model="isProfilePublic" />
            Make my profile visible to the public.
        </div>

        <!-- Loading state -->
        <div v-if="loading" class="loading-state">
          <p>Processing your resume...</p>
          <!-- Add a spinner here if you have one -->
        </div>
    </div>
  </MazDialog>

  <MazDialog class="resume-upload-modal" v-model="showPermissionModal" width="410px" #header="{ close }">
    <button class="modal-close-btn"  @click="close">
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M9.94765 9.33599L6.46366 5.85199L9.94765 2.36798C9.98284 2.33454 10.0109 2.29429 10.03 2.24968C10.0492 2.20507 10.059 2.15703 10.059 2.10849C10.059 2.05994 10.0492 2.0119 10.03 1.96729C10.0109 1.92268 9.98284 1.88243 9.94765 1.84899L8.89765 0.798988L5.15466 4.54199L1.39967 0.786987L0.349655 1.83699C0.314466 1.87043 0.28645 1.91068 0.267303 1.95529C0.248157 1.9999 0.238281 2.04794 0.238281 2.09649C0.238281 2.14503 0.248157 2.19307 0.267303 2.23768C0.28645 2.28229 0.314466 2.32254 0.349655 2.35599L3.83366 5.83998L0.362656 9.33998C0.327467 9.37343 0.299451 9.41368 0.280304 9.45829C0.261157 9.5029 0.251282 9.55094 0.251282 9.59949C0.251282 9.64803 0.261157 9.69607 0.280304 9.74068C0.299451 9.78529 0.327467 9.82554 0.362656 9.85899L1.41267 10.909L5.15566 7.16599L8.91065 10.921L9.96066 9.87099C10.0275 9.79798 10.0635 9.70201 10.0613 9.60308C10.059 9.50415 10.0187 9.4099 9.94866 9.33998L9.94765 9.33599Z" fill="#010101"/>
      </svg>
    </button>
    <div class="setting-inner-modal">
        <h2 class="modal-title">Allow Mic & Camera Access</h2>
        <p class="modal-description">
          Nenzy.ai needs your mic and camera for the interview.
        </p>
        <div class="setting-row setting-row-1">
            Mic & Camera Access <MazSwitch v-model="mediaAccessEnabled" />
        </div>
        <MazBtn right-icon="arrow-right-white" class="done-btn" color="black" @click="handleInterviewStart" :disabled="!mediaAccessEnabled">
            Done
        </MazBtn>
    </div>
  </MazDialog>
</template>

<script setup lang="ts">
import InfoCard from '~/components/JobCreation/InfoCard.vue';
import { useToast } from '~/composables/useToast';
import { getJobDetails, uploadResume } from '~/services/jobService';
import { formatWorkDetails } from '~/utils/formatUtils';
import { parseJobDescription } from '~/utils/markdownParser.ts';

const route = useRoute();
const router = useRouter();
const { isAuthenticated, isCandidate, user } = useAuth();
const { isResumeUploaded, resumeData } = useResume()
const toast = useToast();

const userProfileImage = computed(() => user.value?.profileImage || null)
const userInitials = computed(() => {
  if (!user.value?.name) return 'Guest';
  const names = user.value.name.split(' ');
  return names.map(n => n[0]).join('').toUpperCase();
});

const jobDetails = ref<any>({});
const jobContent = ref<any>({});
const loading = ref(false);
const error = ref<string | null>(null);

// resume upload
const isOpen = ref(false)
const fileInput = ref(null)
const selectedFile = ref(null)
const isDragging = ref(false)
const isProfilePublic = ref(false)

// camera access
const mediaAccessEnabled = ref(false)
const cameraFeed = ref<HTMLVideoElement | null>(null)
const stream = ref<MediaStream | null>(null)
const showPermissionModal = ref(false)

const validFileTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const maxFileSize = 3 * 1024 * 1024; // 3MB in bytes

const triggerFileInput = () => {
  fileInput.value.click();
};

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  validateAndSetFile(file);
};

const onDragOver = () => {
  isDragging.value = true;
};

const onDragLeave = () => {
  isDragging.value = false;
};

const onDrop = (event) => {
  isDragging.value = false;
  const file = event.dataTransfer.files[0];
  validateAndSetFile(file);
};

const validateAndSetFile = async (file) => {
  if (!file) return;

  const toastConfig = {
    type: 'error',
    title: 'Upload Error',
    subtitle: '',
    position: 'top'
  }

  // Check file type
  if (!validFileTypes.includes(file.type)) {
    toast.showToast({
      ...toastConfig,
      subtitle: 'Please upload a valid file (PDF, DOC, or DOCX)',
    })
    return;
  }

  // Check file size
  if (file.size > maxFileSize) {
    toast.showToast({
      ...toastConfig,
      subtitle: 'File size exceeds 5MB limit',
    })
    return;
  }

  selectedFile.value = file;
  loading.value = true
  // Here you would typically handle the file upload to your server
  console.log('Valid file selected:', file.name);
  try {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('isProfilePublic', isProfilePublic.value.toString());
    const { success, message, data } = await uploadResume(formData);
    
    if (success) {
      // toast.showToast({
      //   type: 'success',
      //   title: 'Success',
      //   subtitle: 'Resume processed successfully',
      //   position: 'top'
      // });
      const jobId = route.params.id;
      navigateTo(`/jobs/${jobId}/live-interview`);

    } else {
      toast.showToast({
        ...toastConfig,
        subtitle: message || 'Failed to process resume',
      });
    }
  } catch (error) {
    toast.showToast({
      ...toastConfig,
      subtitle: 'An unexpected error occurred',
    });
  } finally {
    loading.value = false
  }
};

const resetFile = () => {
  selectedFile.value = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

// Expose open/close methods if needed
const openModal = () => {
  isOpen.value = true;
  resetFile();
};

const closeModal = () => {
  isOpen.value = false;
  resetFile();
};

// Fetch job details when component mounts
onMounted(async () => {
  try {
    loading.value = true;
    const response = await getJobDetails(route.params.id as string);
    jobDetails.value = response.data.jobDetails;
    jobContent.value = response.data.jobContent;

    // Check existing permissions first
    const permissionStatus = await Promise.all([
      navigator.permissions.query({ name: 'camera' as any }),
      navigator.permissions.query({ name: 'microphone' as any })
    ]);

    const [cameraPermission, micPermission] = permissionStatus;
    
    // Unified permission handler
    const updateMediaAccessState = () => {
      mediaAccessEnabled.value = cameraPermission.state === 'granted' && 
                              micPermission.state === 'granted';
    };

    // Set initial state
    updateMediaAccessState();
    
    // Add listeners
    cameraPermission.onchange = updateMediaAccessState;
    micPermission.onchange = updateMediaAccessState;

    // Request media access if permissions are prompt/granted
    if (cameraPermission.state !== 'denied' || micPermission.state !== 'denied') {
      await startMediaStream();
    }

  } catch (err) {
    error.value = err.message || 'Failed to load job details';
    if (err.response?.status === 404 || (err.response?.status >= 500 && err.response?.status < 600)) {
      navigateTo(`/jobs`);
    }
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  if (stream.value) {
    stream.value.getTracks().forEach(track => track.stop());
  }
});


const startMediaStream = async () => {
  try {
    if (mediaAccessEnabled.value) {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      stream.value = mediaStream;
      
      // Update camera feed if video is available
      if (cameraFeed.value) {
        cameraFeed.value.srcObject = mediaStream;
      }

      // Add track ended handlers
      mediaStream.getTracks().forEach(track => {
        track.onended = () => {
          mediaAccessEnabled.value = false;
        };
      });
    } else if (stream.value) {
      // Stop all tracks when disabled
      stream.value.getTracks().forEach(track => track.stop());
      stream.value = null;
    }
  } catch (err) {
    console.error('Error accessing media devices:', err);
    mediaAccessEnabled.value = false;
    
    if (err.name === 'NotAllowedError') {
      toast.showToast({
        type: 'error',
        title: 'Permission Denied',
        subtitle: 'Please enable camera/microphone access in your browser settings',
        position: 'top'
      });
    }
  }
};

watch(mediaAccessEnabled, async () => {
  await startMediaStream();
});

// Parse markdown content using the utility
const parsedContent = computed(() => {
  return parseJobDescription(
    jobContent.value.content || '',
    jobContent.value.title || ''
  );
});

// Computed property for formatted work details
const workDetails = computed(() => {
  return formatWorkDetails(
    jobDetails.value.location,
    jobDetails.value.workType,
    jobDetails.value.workSchedule,
    jobDetails.value.experienceLevel,
    jobDetails.value.salary
  );
});

const handleInterviewStart = async () => {
  const jobId = route.params.id;

  if (!mediaAccessEnabled.value) {
    showPermissionModal.value = true
    return;
  }

  // Case 1: Not logged in → Redirect to login
  if (!isAuthenticated.value) {
    return navigateTo({
      path: '/user-registration/login',
      query: {
        redirect: `/jobs/${jobId}`,
        userType: 'Candidate',
      },
    });
  }

  if (!isCandidate.value) {
    // show error toast
    toast.showToast({
      type: 'error',
      title: 'Candidate login',
      subtitle: 'To continue the interview, please login as a Candidate.',
      position: 'top',
    })
    return;
  }

  if (!isResumeUploaded.value) {
    isOpen.value = true;
    resetFile();

    return;
  }

  // Case 3: Valid candidate → Proceed
  navigateTo(`/jobs/${jobId}/live-interview`);
};
</script>


<style scoped>
.candidate-details-row {
  max-width: 980px;
  .card-row {
    .card {
      background: rgba(255, 255, 255, 0.56);
      box-shadow: none;
      &:hover {
        background-color: #ffffff;
      }
    }
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: stretch; /* to allow full height for children */
}

.left {
  /* 75% width */
  flex: 3;
  display: flex;
  flex-direction: column;
}

.seeall-job-btn {
  display: flex;
  align-items: center;
  padding: 0 !important;
  margin-bottom: 1.2rem !important;
  background: none !important;
  font-size: 12px !important;
  svg {
    margin-right: 5px;
    transition: all ease-in 0.1s;
  }
  &:hover {
    svg {
      transform: translateX(2px);
    }
  }
}

.left-row-1 {
  margin-top: 40px;
  margin-bottom: 0.5rem;
  .company-icon {
    width: 60px;
    height: 60px;
    border-radius: 60px;
    padding: 4px;
    border: 1px solid #CECECE;
    margin-bottom: 5px;
    img {
      width: 100%;
      height: 100%;
      object-fit: fill;
    }
  }
  label {
    display: block;
    font-size: 20px;
    color: #696767;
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

.job-title {
  margin: 8px 0;
  font-weight: 400;
  font-size: 50px;
  line-height: 100%;
}

.job-title-input {
  margin: 8px 0;
  font-weight: 400;
  font-size: 50px;
  line-height: 100%;
  width: 100%;
  padding: 0; /* Remove default input padding */
  font-family: inherit; /* Match surrounding text */
  color: inherit; /* Match surrounding text color */
  background: transparent; /* Remove default input background */
  border: none; /* Remove default border */
  border-bottom: 1px solid #ccc; /* Optional: visual cue for editing */
  outline: none; /* Remove focus outline (replace with custom if needed) */
}

/* Optional: Better focus state for accessibility */
.job-title-input:focus {
  border-bottom-color: grey; /* Example focus style */
}

.job-section {
  margin-bottom: 20px;
}

.location {
  font-size: 22px;
}

.right {
  /* 25% width */
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  padding: 1rem 0; /* equidistant from top and bottom */
}

.salary {
  min-width: 244px;
  height: 60px;
  border-radius: 90px;
  background-color: #3C3C3C0F;
  padding: 0 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: 400;
  font-size: 20px;
  text-transform: uppercase;
}

.n-btn {
  height: 60px;
  padding: 0 40px;
}


.published-badge {
  padding: 8px 16px;
  background: #D6E6FF;
  color: black;
  border-radius: 20px;
  font-weight: 500;
}

.card-row {
  margin-top: 10px;
  display: grid;
  gap: 25px;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  grid-template-columns: repeat(4, 1fr);
  @media screen and (max-width:800px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (max-width:480px) {
    grid-template-columns: repeat(1, 1fr);
  }
}

.company-details {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
}

.company-details-title {
  font-weight: 400;
  font-size: 40px;
}

.company-details-subtitle {
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
}

.section-title {
  margin-top: 10px;
  font-weight: 400;
  font-size: 30px;
}

.paragraph-content {
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}

.bullet-list {
  font-weight: 400;
  font-size: 16px;
  line-height: 40px;
  padding-left: 15px;
}

.footer-divider {
  margin: 30px -10vw;
}
.bottom-footer{
  border-top: 1px solid #DBC6BE;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  margin-top: 2rem;
}

/* Video Section Styles - Using SCSS nesting */
.video-section {
  position: relative;
  margin-bottom: 3rem;
  
  .video-container {
    position: relative;
    border-radius: 1rem;
    overflow: hidden;
    max-height: 650px;
    box-shadow: 10px 44px 24px -10px #0000001C;
    
    .video-wrapper {
      position: relative;
      width: 100%;
      padding-bottom: 56.25%;
      height: 0;
      overflow: hidden;
      
      .video-placeholder {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        background-color: #000;
      }
    }
    
    .video-overlay {
      position: absolute;
      bottom: 1rem;
      left: 1rem;
      z-index: 2;
      
      .video-tags {
        display: flex;
        gap: 1rem;
        font-size: 12px;
        
        .video-tag {
          display: flex;
          align-items: center;
          color: #CECECE;
          gap: 5px;
        }
      }
    }
  }
  
  .interview-card {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 2rem;
    background-color: #fff;
    border-radius: 1rem;
    padding: 1.5rem;
    width: 250px;
    z-index: 3;

    @media screen and (max-width:680px) {
      display: flex;
      .candidate-photo {
        max-width: 220px;
        margin-right: 1rem;
      }
    }

    @media screen and (max-width:576px) {
      flex-direction: column;
    }
    
    .candidate-photo {
      width: 100%;
      height: 120px;
      border-radius: 0.5rem;
      overflow: hidden;
      margin-bottom: 1rem;

      @media screen and (max-width:576px) {
        margin-bottom: 1rem;
      }
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .interview-date {
      display: flex;
      align-items: center;
      font-size: 0.75rem;
      margin-bottom: 0.5rem;
      
      .date-separator {
        margin: 0 0.25rem;
      }
    }
    
    .interview-heading {
      font-size: 2rem;
      font-weight: 400;
      margin: 0 0 1rem;
      @media screen and (max-width:680px) {
        br {
          display: none;
        }
      }
    }
    
    .interview-btn {
      width: 100%;
      padding: 0.55rem 1rem;
      border-radius: 2rem;
      font-weight: 400;
    }
  }
  
  @media (max-width: 768px) {
    .interview-card {
      position: relative;
      margin: -1.5rem 0 1rem auto;
      width: 80%;
      transform: none;
      max-width: 300px;
      top: auto;
      bottom: 5%;
    }
  }

  @media (max-width: 680px) {
     .interview-card {
        position: initial;
        margin: 1rem auto;
        width: 100%;
        max-width: 100%;
     }
  }
  
  @media (max-width: 480px) {
    .interview-card {
      width: 100%;
    }
  }
}

.resume-inner-modal {
  max-width: 310px;
  margin: auto;
  text-align: center;
  .modal-title {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 0.6rem;
  }
  .modal-description{
    color:#696767;
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.3;
  }
  .visibility-option {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 12px;
    font-weight: 400;
    .m-switch {
      transform: scale(0.7);
      margin-left: -15px;
    }
  }
}

.m-dialog-content {
  padding: 0 !important;
}

.modal-close-btn {
  border: 1px solid #DBDBDB;
  width: 30px;
  height: 30px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-top: 15px;
  margin-right: 15px;
}

 .upload-area {
    border: 1px solid #CECECE;
    border-radius: 0.5rem;
    padding: 2rem;
    margin-bottom: 1rem;
    transition: border-color 0.2s;
    cursor: pointer;
    position: relative;
    text-align: center;
    margin-top: 2rem;
    
    &:hover, &.drag-over {
      border-color: #010101;
    }
    
    .upload-icon {
      margin-bottom: 1rem;
      
      img {
        width: 65px;
      }
    }
    
    .file-input {
      position: absolute;
      width: 0.1px;
      height: 0.1px;
      opacity: 0;
      overflow: hidden;
      z-index: -1;
    }
    
    .upload-btn {
      border-radius: 2rem !important;
      padding: 0.75rem 2rem !important;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;
      margin-top: 0.4rem;
      
      &:hover {
        background-color: #000000;
        color: #ffffff;
      }
    }
    
    .selected-file {
      margin-top: 1rem;
      font-size: 0.875rem;
      color: #666666;
      word-break: break-all;
    }
  }

  .camera-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scaleX(-1);
  background-color: #f0f0f0;
}

.candidate-initials {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #d9d9d9;
  color: #333;
  font-weight: bold;
  font-size: 1.5rem;
}

.setting-inner-modal {
  max-width: 310px;
  margin: auto;
  text-align: center;
  .modal-title {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 0.6rem;
  }
  .modal-description{
    color:#696767;
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.3;
  }
  .done-btn {
    border-radius: 40px !important;
    padding: 0.8rem 2rem !important;
    margin: 2rem auto;
    font-weight: 300 !important;
  }
  .setting-row {
    width: 100%;
    max-width: 280px;
    border-radius: 10px;
    font-size: 18px;
    font-weight: 400;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 1.2rem;
    margin-top: 1rem;
    .m-switch {
        margin-top: -5px !important;
        transform: scale(0.90);
        :deep(.m-switch__toggle) {
            &::before {
                border: 0 !important;
            }
        }
    }
    &.setting-row-1 {
        background: #FFE9E3;
    }
  }
}
</style>
