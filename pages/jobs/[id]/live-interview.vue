<template>
    <div class="video-interview-container">
        <!-- Nenzy.ai Logo -->
        <div class="logo">
            <img src="/assets/logo-light.png" alt="Nenzy.ai" />
        </div>

        <div class="main-video-container">
            <video v-show="mediaAccessEnabled" class="main-video" ref="userVideoRef" autoplay muted playsinline></video>
            <div v-show="!mediaAccessEnabled" class="black-screen"></div>

            <div class="job-info-overlay">
                <div class="job-title">{{ role }}</div>
                <div class="company-name">{{ companyName }}</div>
            </div>
        </div>

        <!-- Timer -->
        <div class="timer-container">
            <div class="timer-circle">
                <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="24" fill="none" stroke="#FFFFFF61" stroke-width="1" stroke-opacity="1" />
                    <circle cx="30" cy="30" r="24" fill="none" stroke="#FF0F0F" stroke-width="2"
                        stroke-dasharray="150.8" :stroke-dashoffset="timerOffset" transform="rotate(-90 30 30)" />
                </svg>
            </div>
            <div class="timer-text">
                <div class="timer-label">Time Left</div>
                <div class="timer-countdown">{{ formattedTime }}</div>
            </div>
        </div>

        <div class="pip-container">
            <video 
              ref="pipVideoRef"
              class="pip-video" 
              muted 
              playsinline
            >
              <source src="/assets/nenzy-intervie-video.mp4" type="video/mp4">
            </video>
            <div class="pip-controls">
              <div class="voice-loader" :class="{ active: isUserSpeaking }">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
              </div>
            </div>
        </div>

        <div class="call-controls">
            <button class="control-button settings" @click="openSettingsModal">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path
                        d="M6.59816 0.000750241C6.48076 0.0051705 6.37859 0.0321825 6.28722 0.0827683C6.04358 0.217827 5.97039 0.471749 5.90654 0.695698C5.84268 0.919646 5.78325 1.14312 5.6408 1.3263C5.49884 1.50949 5.2719 1.67206 4.81557 1.75948C4.35924 1.8469 4.09301 1.77667 3.89555 1.6588C3.69808 1.54093 3.56399 1.35774 3.42497 1.17258C3.28596 0.987417 3.12681 0.775249 2.85174 0.739403C2.57666 0.703551 2.29226 0.853346 1.89782 1.19909C1.50339 1.54485 1.31525 1.80859 1.3074 2.09197C1.29954 2.37535 1.47932 2.57131 1.6365 2.74026C1.79418 2.90871 1.95087 3.0698 2.03438 3.28738C2.11789 3.50495 2.1454 3.78931 1.99116 4.23722C1.83692 4.68562 1.64192 4.88748 1.44346 5.00289C1.24502 5.1188 1.02349 5.14335 0.79753 5.1738C0.571573 5.20426 0.315172 5.24158 0.147663 5.4675C-0.0198339 5.69342 -0.0375267 6.02148 0.0577729 6.54405C0.153558 7.06661 0.28324 7.36325 0.519508 7.51157C0.755777 7.6599 1.00825 7.59752 1.22978 7.54202C1.45132 7.48702 1.67138 7.42857 1.89733 7.46295C2.12329 7.49733 2.37381 7.61422 2.67589 7.9752C2.97798 8.33618 3.05363 8.60827 3.05215 8.84204C3.05068 9.0758 2.96423 9.28749 2.8768 9.50309C2.78936 9.71869 2.68818 9.96378 2.79526 10.2251C2.90283 10.4868 3.16956 10.6661 3.65929 10.8424C4.14901 11.0187 4.46781 11.0521 4.71145 10.9171C4.95509 10.782 5.02827 10.5237 5.09262 10.2997C5.15647 10.0758 5.21542 9.85671 5.35787 9.674C5.49983 9.49131 5.72677 9.32776 6.18309 9.24034C6.63942 9.15292 6.91007 9.22315 7.10705 9.34102C7.30452 9.45889 7.43469 9.64159 7.5732 9.82675C7.71222 10.0119 7.87137 10.2246 8.14644 10.2604C8.42152 10.2963 8.70592 10.1465 9.10036 9.80072C9.49479 9.45497 9.68341 9.18681 9.69078 8.90343C9.69864 8.62005 9.51886 8.42852 9.36118 8.26005C9.20351 8.0916 9.04681 7.9305 8.9633 7.71293C8.8798 7.49536 8.85229 7.21099 9.00653 6.76308C9.16224 6.31517 9.35725 6.11283 9.5557 5.99692C9.75414 5.8815 9.97567 5.85253 10.2016 5.82208C10.4276 5.79163 10.6845 5.75921 10.852 5.53329C11.02 5.30737 11.0377 4.9788 10.9419 4.45625C10.8466 3.93369 10.7159 3.63754 10.4801 3.48872C10.2439 3.3404 9.9909 3.40278 9.76937 3.45827C9.54784 3.51328 9.3322 3.57123 9.10625 3.53685C8.88029 3.50247 8.62585 3.38116 8.32376 3.02067C8.02118 2.65969 7.94602 2.3876 7.947 2.15383C7.94848 1.92005 8.03542 1.7128 8.12236 1.49719C8.20979 1.28159 8.31541 1.0365 8.20832 0.774736C8.10075 0.512968 7.8296 0.333703 7.33988 0.157381C7.03336 0.0468765 6.79415 -0.00710783 6.59816 0.000750241ZM5.5008 3.53487C6.58832 3.53487 7.46612 4.41252 7.46612 5.49989C7.46612 6.58724 6.58833 7.46541 5.5008 7.46541C4.41328 7.46541 3.53498 6.58727 3.53498 5.49989C3.53498 4.41253 4.41325 3.53487 5.5008 3.53487Z"
                        fill="white" />
                </svg>
            </button>
            <button class="control-button submit" :disabled="!mediaAccessEnabled || isSessionActive" @click="startInterview">
                Start
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                    <path d="M9.89342 1.84716L0.72055 0.33081C0.571721 0.306268 0.437292 0.401307 0.392361 0.561656C0.347473 0.722766 0.403176 0.909961 0.528383 1.01856L3.85668 3.9073L2.49941 8.10017C2.44832 8.25784 2.4973 8.44691 2.61897 8.56166C2.70684 8.64411 2.81667 8.67315 2.91429 8.64598C2.95165 8.63559 2.98737 8.61689 3.01926 8.58975L10.0897 2.55238C10.1947 2.46275 10.2354 2.30043 10.1918 2.14403C10.1483 1.98763 10.0297 1.86964 9.89342 1.84716Z" fill="white"/>
                </svg>
            </button>
            <button class="control-button phone" :disabled="!isSessionActive" @click="endInterview">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path
                        d="M2.86689 7.13264C4.76821 9.03289 6.36528 9.99721 7.6123 9.99721C7.98239 10.0144 8.35185 9.95186 8.69561 9.81379C9.03938 9.67573 9.34942 9.46538 9.60469 9.19703C9.82514 8.96721 9.96194 8.67005 9.99316 8.35321C10.0244 8.03638 9.94818 7.71825 9.77682 7.44988C8.9902 6.91847 8.09826 6.56265 7.16171 6.40664C7.0687 6.40121 6.97554 6.41458 6.88781 6.44595C6.80008 6.47731 6.71958 6.52603 6.65111 6.58919C6.45963 6.76461 6.33482 7.00088 6.2979 7.25785V7.26154C6.27595 7.26484 6.25378 7.26642 6.23158 7.26627C6.05261 7.26627 5.3683 7.16789 4.09917 5.89843C2.74477 4.5469 2.71897 3.86719 2.74003 3.70305C2.99715 3.66615 3.23355 3.54142 3.40907 3.35005C3.6928 3.06648 3.647 2.53671 3.25695 1.57922C3.07639 1.10187 2.83942 0.64779 2.55106 0.226639C2.35695 0.0682267 2.11067 -0.0120695 1.86043 0.00147145C1.46987 -0.00735571 1.09099 0.134949 0.802914 0.398671C0.534529 0.653866 0.324182 0.96375 0.186133 1.30732C0.0480839 1.65088 -0.01444 2.0201 0.00280004 2.38993C0.00280004 3.63624 0.966095 5.2324 2.86689 7.13264Z"
                        fill="white" />
                </svg>
            </button>
        </div>

        <!-- Footer -->
        <div class="footer">
            <div class="powered-by">© Powered by Nenzy.ai</div>
        </div>
    </div>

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
            <MazBtn right-icon="arrow-right-white" class="done-btn" color="black" @click="requestMediaPermissions" :disabled="!mediaAccessEnabled" >
              Done
            </MazBtn>
        </div>
    </MazDialog>
</template>

<script setup>
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { endInterviewSession, generateSessionToken, evaluateInterviewSession } from '~/services/jobService';

const router = useRouter();
const route = useRoute()
const { isAuthenticated, isCandidate } = useAuth();

// Refs for media elements and streams
const userVideoRef = ref(null);
const userStream = ref(null);
const audioContext = ref(null);
const pipVideoRef = ref(null);
const peerConnection = ref(null);
const dataChannel = ref(null);
const audioElement = ref(null);

// Interview state
const interviewStarted = ref(false);
const isSessionActive = ref(false);
const sessionData = ref(null);
const interviewData = ref(null);
const sessionId = computed(() => sessionData.value?.id);
const sessionSecret = computed(() => sessionData.value?.client_secret.value);
const conversation = ref([]);

const analyser = ref(null);
const isUserSpeaking = ref(false);
const role = ref('')
const companyName = ref('')

// Permission states
const mediaAccessEnabled = ref(false);
const showPermissionModal  = ref(false);

// Timer state
const totalTime = ref(10 * 60); // Default 10 minutes in seconds
const timeRemaining = ref(totalTime.value);
const timerInterval = ref(null);

// Computed properties
const formattedTime = computed(() => {
    const minutes = Math.floor(timeRemaining.value / 60);
    const seconds = timeRemaining.value % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
});

const timerOffset = computed(() => {
    // Calculate the circumference of the circle
    const circumference = 2 * Math.PI * 24;
    // Calculate how much of the circle should be filled
    const percentComplete = 1 - (timeRemaining.value / totalTime.value);
    return circumference * percentComplete;
});

// Initialize audio analysis
const initAudioAnalysis = () => {
  if (!audioContext.value) {
    audioContext.value = new (window.AudioContext || window.webkitAudioContext)();
    analyser.value = audioContext.value.createAnalyser();
    analyser.value.fftSize = 256;
    
    const source = audioContext.value.createMediaStreamSource(userStream.value);
    source.connect(analyser.value);
    
    checkSpeaking();
  }
};

// Detect if user is speaking
const checkSpeaking = () => {
  if (!analyser.value) return;
  
  const bufferLength = analyser.value.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  analyser.value.getByteFrequencyData(dataArray);
  
  let sum = 0;
  for (let i = 0; i < bufferLength; i++) {
    sum += dataArray[i];
  }
  const average = sum / bufferLength;
  
  isUserSpeaking.value = average > 30; // Threshold for speech detection
  pipVideoRef.value.muted = isUserSpeaking.value;
  
  if (isUserSpeaking.value) {
    pipVideoRef.value.pause();
  } else {
    pipVideoRef.value.play().catch(e => console.log("PIP play error:", e));
  }
  
  requestAnimationFrame(checkSpeaking);
};

// Initialize interview session
const initInterviewSession = async () => {
  try {
    if (sessionId.value) {
      await endInterviewSession(sessionId.value);
    }
    const jobId = route.params.id;
    const result = await generateSessionToken(jobId);
    console.log('result', result)
    
    if (result.success) {
      sessionData.value = result?.session;
      interviewData.value = result?.interview;
      role.value = result?.role;
      companyName.value = result?.company
      return true;
    }
    return false;
  } catch (error) {
    console.error('Failed to initialize interview session:', error);
    return false;
  }
};

// Configure session with Whisper
const configureSession = async () => {
  if (!dataChannel.value) return;

  const sessionConfig = {
    type: "session.update",
    session: {
      modalities: ["text", "audio"],
      voice: "alloy",
      input_audio_transcription: { model: "whisper-1" },
      turn_detection: {
        type: "server_vad",
        threshold: 0.9,
        silence_duration_ms: 1000,
      }
    }
  };

  dataChannel.value.send(JSON.stringify(sessionConfig));
};

// Clear timer
const clearTimer = () => {
  if (timerInterval.value) {
    clearInterval(timerInterval.value);
    timerInterval.value = null;
  }
};

// Start timer
const startTimer = () => {
  clearTimer();
  timerInterval.value = setInterval(() => {
    if (timeRemaining.value > 0) {
      timeRemaining.value--;
    } else {
      endInterview();
    }
  }, 1000);
};

// Start interview session
const startInterview = async () => {
  try {
    // Setup WebRTC
    const pc = new RTCPeerConnection();
    peerConnection.value = pc;

    // Audio setup
    audioElement.value = new Audio();
    audioElement.value.autoplay = true;
    pc.ontrack = (e) => {
      audioElement.value.srcObject = e.streams[0];
    };

    // Add microphone track
    const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    userStream.value = micStream;
    pc.addTrack(micStream.getTracks()[0]);

    // Create data channel
    const dc = pc.createDataChannel("interview-events");
    dataChannel.value = dc;

    // Handle data channel messages
    dc.onmessage = (e) => {
      const event = JSON.parse(e.data);
      switch (event.type) {
        case "conversation.item.input_audio_transcription.completed":
          conversation.value.push({
            id: event.item_id,
            role: "user",
            text: event.transcript.trim(),
            timestamp: new Date().toLocaleTimeString()
          });
          break;
        case "response.audio_transcript.done":
          conversation.value.push({
            id: event.item_id,
            role: "assistant",
            text: event.transcript.trim(),
            timestamp: new Date().toLocaleTimeString()
          });
          break;
      }
    };

    dc.onopen = async () => {
      isSessionActive.value = true;
      await configureSession();
    };

    // Create and send offer
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const sdpResponse = await fetch(
      `https://api.openai.com/v1/realtime?model=gpt-4o-mini-realtime-preview`,
      {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${sessionSecret.value}`,
          "Content-Type": "application/sdp",
        },
      }
    );

    // Set remote description
    await pc.setRemoteDescription({
      type: "answer",
      sdp: await sdpResponse.text(),
    });

  } catch (error) {
    console.error("Interview error:", error);
    endInterview();
  }
};

// Cleanup resources
const cleanupResources = () => {
  clearTimer();
  if (peerConnection.value) {
    peerConnection.value.close();
    peerConnection.value = null;
  }
  if (userStream.value) {
    userStream.value.getTracks().forEach(track => track.stop());
    userStream.value = null;
  }
  
  if (audioContext.value) {
    audioContext.value.close();
    audioContext.value = null;
  }
  isSessionActive.value = false;
  interviewStarted.value = false;
  mediaAccessEnabled.value = false;
};

// End interview
const endInterview = async () => {
  try {
    const result = await evaluateInterviewSession(interviewData.value._id, conversation.value);

    if (result.success) {
      console.log('Interview evaluated:', result.data);
    }
    if (sessionId.value) {
      await endInterviewSession(sessionId.value);
    }
  } catch (error) {
    console.error('Error ending session:', error);
  } finally {
    cleanupResources();
    // router.push('/jobs');
  }
};

// Updated permission request
const requestMediaPermissions  = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    
    mediaAccessEnabled.value = true;
    userStream.value = stream;
    userVideoRef.value.srcObject = stream;
    showPermissionModal.value = false;
    
    if (userVideoRef.value) {
      userVideoRef.value.srcObject = stream;
      userVideoRef.value.play().catch(e => console.error("Video play error:", e));
    }
  } catch (error) {
    console.error("Permission error:", error);
    
    // Handle specific permission cases
    if (error.name === 'NotAllowedError') {
      alert('Please enable camera/microphone access in your browser settings.');
    }
    mediaAccessEnabled.value = false;
  }
};

// Open settings modal
const openSettingsModal = () => {
  showPermissionModal.value = true;
};

const handleBeforeUnload = (event) => {
  if (interviewStarted.value) {
    event.preventDefault();
    event.returnValue = ''; // Required for Chrome to trigger confirmation dialog
  }
};

// Lifecycle hooks
onMounted(async () => {
  if (!isAuthenticated.value || !isCandidate.value) {
    router.push('/');
    return;
  }
  
  window.addEventListener('beforeunload', handleBeforeUnload);

  try {
    await initInterviewSession();

    const devices = await navigator.mediaDevices.enumerateDevices();
    const hasMediaDevices = devices.some(d => 
      (d.kind === 'videoinput' || d.kind === 'audioinput') && d.deviceId
    );
    
    // 3. Request permissions if devices exist
    if (hasMediaDevices) {
      const granted = await requestMediaPermissions();
      showPermissionModal.value = !granted;
    } else {
      showPermissionModal.value = true;
    }
  } catch (error) {
    console.error("Device check error:", error);
    showPermissionModal.value = true;
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload);
  cleanupResources()
});
</script>

<style lang="scss" scoped>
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

.video-interview-container {
    position: relative;
    width: 100%;
    height: 100vh;
    background-color: #000000;
    color: #ffffff;
    overflow: hidden;

    &::after {
        content: " ";
        background: linear-gradient(180.1deg, rgba(0, 0, 0, 0) 57.6%, rgba(0, 0, 0, 0.82) 99.91%);
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        bottom: 0;
        right: 0;
        z-index: 0;
    }

    .logo {
        position: absolute;
        top: 30px;
        left: 30px;
        z-index: 10;

        @media screen and (max-width:740px) {
            left: 20px;
            top: 30px;
            display: none;
        }

        img {
            height: 26px;
        }
    }

    .main-video-container {
        position: relative;
        width: 100%;
        height: 100%;

        .main-video {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .job-info-overlay {
            position: absolute;
            bottom: 86px;
            left: 0;
            right: 0;
            text-align: center;
            padding: 10px;
            z-index: 10;

            @media screen and (max-width:740px) {
                bottom: 65px;
            }

            .job-title {
                font-size: 1.3rem;
                font-weight: 400;
                margin-bottom: 0;
                @media screen and (max-width:768px) {
                    font-size: 0.9rem;
                    line-height: 1.1;
                }
            }

            .company-name {
                font-size: 2rem;
                font-weight: 400;
                @media screen and (max-width:768px) {
                    font-size: 1.5rem;
                }
            }
        }
    }

    .timer-container {
        position: absolute;
        bottom: 70px;
        left: 30px;
        display: flex;
        align-items: center;
        z-index: 10;

        @media screen and (max-width:740px) {
            bottom: auto;
            top: 20px;
            left: 20px;
        }

        .timer-circle {
            margin-right: 10px;
        }

        .timer-text {
            .timer-label {
                font-size: 14px;
                opacity: 0.8;
            }

            .timer-countdown {
                font-size: 28px;
                font-weight: 700;
            }
        }
    }

    .pip-container {
        position: absolute;
        bottom: 30px;
        right: 30px;
        width: 180px;
        height: 120px;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 10px 44px 24px -10px #0000001C;
        z-index: 10;
        border: 3px solid #ffffff;

        @media screen and (max-width:740px) {
            bottom: auto;
            top: 20px;
            right: 20px;
            width: 120px;
            height: 90px;
            border: 2px solid #ffffff;
        }

        .voice-loader {
            display: flex;
            align-items: center;
            gap: 2.5px;
            background: white;
            width: 33px;
            height: 23px;
            border-radius: 6px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            justify-content: center;
            margin: 4px 4px auto auto;

            @media screen and (max-width:740px) {
                transform: scale(0.7);
                margin: 0 0 auto auto;
            }

            .bar {
                width: 2px;
                height: 10px;
                background-color: #57606f;
                border-radius: 6px;
                animation: pulse 1s infinite ease-in-out;

                @for $i from 1 through 4 {
                    &:nth-child(#{$i}) {
                        animation-delay: 0.1s * ($i - 1);
                    }
                }
            }
        }

        @keyframes pulse {

            0%,
            100% {
                transform: scaleY(0.5);
            }

            50% {
                transform: scaleY(1);
            }
        }

        .pip-video {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .pip-controls {
            position: absolute;
            top: 5px;
            right: 5px;

            .pip-button {
                background-color: rgba(0, 0, 0, 0.5);
                border: none;
                border-radius: 4px;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #ffffff;
                cursor: pointer;

                &:hover {
                    background-color: rgba(0, 0, 0, 0.7);
                }
            }
        }
    }

    .call-controls {
        position: absolute;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10;

        @media screen and (max-width:740px) {
            bottom: 20px;
        }

        .control-button {
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;

            &.settings {
                background-color: rgba(#010101, 0.25);
                color: #ffffff;
                transition: all ease-in 0.1s;

                &:hover {
                    transform: scale(1.1);
                }
            }

            &.submit {
                background-color: #FF6641;
                color: #ffffff;
                border-radius: 6px;
                width: auto;
                padding: 0 20px;
                display: flex;
                align-items: center;
                gap: 5px;
                font-weight: 400;
            }

            &.phone {
                background-color: rgba(#010101, 0.25);
                color: #ffffff;
                transition: all ease-in 0.1s;

                &:hover {
                    transform: scale(1.1);
                }
            }

            &:hover {
                opacity: 0.9;
            }
        }
    }

    .footer {
        position: absolute;
        bottom: 30px;
        left: 30px;
        font-size: 12px;
        opacity: 0.7;
        z-index: 10;
        @media screen and (max-width:740px) {
            display: none;
        }
    }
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
    &.setting-row-2 {
        background: #D6E6FF;
    }
  }
}
</style>