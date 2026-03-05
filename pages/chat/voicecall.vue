<template>
  <div v-if="isLoading" class="fullscreen-loader">
    <Vue3Lottie animationLink="/lottie-files/loader.json" />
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
        </div>
      </div>
    </div>
  </transition>


  <div class="d-lg-none">
    <div class="chathome-page audiocall-wrapper">
    <div class="container">
      <div class="voicecall-main">
        <div class="audiocall-left">

          <div class=" d-flex justify-content-between">
            <div >
              <div class="navbar navbar-expand-lg text-black " >
                <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
                  <ul class="navbar-nav" style="background-color: transparent; color:black">
                    <li>
                      <div class="cols" >
                        <h1>{{ interviewData?.duration }}</h1>
                        <div class="right-dtls" >
                          <label >MINUTES</label>
                          <p>Duration</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <h1>15</h1>
                        <div class="right-dtls">
                          <label >AVERAGE</label>
                          <p>Questions</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <div class="right-dtls">
                          <label >JOB TITLE</label>
                          <p>{{ jobTitle }}</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <div class="right-dtls">
                          <label >COMPANY</label>
                          <p>{{ companyName }}</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <img src="public/assets/3blackDots.svg" alt="" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div class="time-card">

                  <div class="circle-bar">
                    <div class="time-progress">
                      <div class="progress" :data-value="remainingPercentage">
                        <span class="progress-left">
                          <span class="progress-bar"></span>
                        </span>
                        <span class="progress-right">
                          <span class="progress-bar"></span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label>Time Left</label>
                    <h3>{{ formattedMinutes }}:{{ formattedSeconds }}</h3>
                  </div>

              </div>

            </div>

           <div>

            </div>

          </div>
          
          
          <div>

            
            
            <div class="audioui-wrapper-sm" >
              <img class="voice-lines" src="public/assets/voice-lines.png" alt="" />
              <div class="faceimg">
                <Vue3Lottie class="glow-animation" animationLink="/lottie-files/voice-glow.json" />
                <Vue3Lottie animationLink="/lottie-files/voice.json" />
                <img src="public/assets/ai-audio.png" alt="" />
              </div>
            </div>

          </div>

          <div class="question-box">
            <p>{{ displayedText }}</p>
          </div>
          <div>
          </div>
        </div>

        <div class="audiocall-right  ">
          <div class="audiocall-right-inner">
            <div class="video-info" style="text-align: center;">
              <p>{{ interviewData?.jobId?.title }}</p>
              <h1>{{ userName }}</h1>
            </div>
            <video class="video-area" ref="videosm" autoplay playsinline></video>

           
            <div class="video-bottom-bar flex-column gap-4">
              <div class="center-action">
                <button @click="toggleCamera" :class="{ active: !isCameraOn }"
                  data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip" data-bs-placement="top"
                  :title="isCameraOn ? 'Camera' : 'Stop Camera'">
                  <img src="public/assets/icons/video.svg" alt="" />
                </button>

                <button @click="handleSubmitInterview" data-bs-custom-class="vcallaction-tooltip"
                  data-bs-toggle="tooltip" class="active" data-bs-placement="top" title="End Call">
                  <img src="public/assets/icons/phone.svg" alt="" />
                </button>
                <div data-bs-toggle="offcanvas" href="#global-drawer" role="button" aria-controls="offcanvasExample">
                  <button @click="getRecentChat" data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip"
                    data-bs-placement="top" title="Chat">
                    <img src="public/assets/icons/chat.svg" alt="" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          <div class="mt-5" >
            <div  v-if="!isNenzySpeaking && !isCandidateSpeaking && !isNenzyThinking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button" @click="toggleRecording" width="100%">
                <img src="public/assets/icons/audioWhite.svg" alt="Give Answer" class="icon" />
                <span class="button-text">Give the Answer</span>
              </maz-button>
            </div>

            <div  v-if="isCandidateSpeaking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button candidate-speaking" @click="toggleRecording" width="100%">
                <img src="public/assets/icons/audioWhite.svg" alt="Finish Answering" class="icon" />
                <span class="button-text">Finish Answering</span>
              </maz-button>
            </div>

            <div  v-if="isNenzyThinking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button  thinking" width="100%">
                <img src="public/assets/icons/audioBlack.svg" alt="Nenzy is Thinking" class="icon" />
                <span class="button-text">Nenzy is Thinking</span>
              </maz-button>
            </div>

            <div    v-if="isNenzySpeaking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button speaking" width="100%">
                <img src="public/assets/icons/audioBlack.svg" alt="Nenzy is Speaking" class="icon" />
                <span class="button-text">Nenzy is Speaking</span>
              </maz-button>
            </div>


           
          </div>

          <div class="d-flex justify-content-end mt-4"><span>© Powered </span> by Nenzy.ai</div>
          
        </div>
        
      </div>
    </div>
  </div>
  </div>

  <!-- END SMALL SCREEEN -->
  <div class="d-none d-lg-block">
    <div class="chathome-page audiocall-wrapper">
    <div class="container">
      <div class="voicecall-main">
        <div class="audiocall-left">
          <div>
            <a class="navbar-brand" href="/home">
              <img src="/assets/logo.png" alt="" />
            </a>
          </div>
          <div>
            <div class="audioui-wrapper">
              <img class="voice-lines" src="/assets/voice-lines.png" alt="" />
              <div class="faceimg">
                <Vue3Lottie class="glow-animation" animationLink="/lottie-files/voice-glow.json" />
                <Vue3Lottie animationLink="/lottie-files/voice.json" />
                <img src="public/assets/ai-audio.png" alt="" />
              </div>
            </div>
            <h4 class="center-subtitles">Nenzy, Your AI Interviewer</h4>
          </div>

          <div class="question-box">
            <p>{{ displayedText }}</p>
          </div>
          <div>

            <div class="time-card">

              <div class="circle-bar">
                <div class="time-progress">
                  <div class="progress" :data-value="remainingPercentage">
                    <span class="progress-left">
                      <span class="progress-bar"></span>
                    </span>
                    <span class="progress-right">
                      <span class="progress-bar"></span>
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <label>Time Left</label>
                <h3>{{ formattedMinutes }}:{{ formattedSeconds }}</h3>
              </div>
            </div>


            <div class="video-bottom-bar" v-if="!isNenzySpeaking && !isCandidateSpeaking && !isNenzyThinking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button" @click="toggleRecording" width="100%">
                <img src="/assets/icons/audioWhite.svg" alt="Give Answer" class="icon" />
                <span class="button-text">Give the Answer</span>
              </maz-button>
            </div>

            <div class="video-bottom-bar" v-if="isCandidateSpeaking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button candidate-speaking" @click="toggleRecording" width="100%">
                <img src="/assets/icons/audioWhite.svg" alt="Finish Answering" class="icon" />
                <span class="button-text">Finish Answering</span>
              </maz-button>
            </div>

            <div class="video-bottom-bar" v-if="isNenzyThinking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button  thinking" width="100%">
                <img src="/assets/icons/audioBlack.svg" alt="Nenzy is Thinking" class="icon" />
                <span class="button-text">Nenzy is Thinking</span>
              </maz-button>
            </div>

            <div class="video-bottom-bar" v-if="isNenzySpeaking">
              <maz-button :disabled="isNenzySpeaking || interviewEnded || interviewEndedDueToTimeOut"
                class="action-button interactive-button speaking" width="100%">
                <img src="/assets/icons/audioBlack.svg" alt="Nenzy is Speaking" class="icon" />
                <span class="button-text">Nenzy is Speaking</span>
              </maz-button>
            </div>

          </div>
        </div>
        <div class="audiocall-right">
          <div class="audiocall-right-inner">
            <div class="video-info">
              <p>{{ interviewData?.jobId?.title }}</p>
              <h1>{{ userName }}</h1>
            </div>
            <video class="video-area" ref="video" autoplay playsinline></video>

            <div>

              <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
                  <ul class="navbar-nav">
                    <li>
                      <div class="cols">
                        <h1>{{ interviewData?.duration }}</h1>
                        <div class="right-dtls">
                          <label>MINUTS</label>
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
                          <p>{{ jobTitle }}</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <div class="right-dtls">
                          <label>COMPANY</label>
                          <p>{{ companyName }}</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
                      <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
                        fill="black" />
                    </svg>
                  </button>
                </div>
              </nav>
            </div>
            <div class="video-bottom-bar flex-column gap-4">


              <div class="center-action">

                <button @click="toggleCamera" :class="{ active: !isCameraOn }"
                  data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip" data-bs-placement="top"
                  :title="isCameraOn ? 'Camera' : 'Stop Camera'">
                  <img src="/assets/icons/video.svg" alt="" />
                </button>

                <button @click="handleSubmitInterview" data-bs-custom-class="vcallaction-tooltip"
                  data-bs-toggle="tooltip" class="active" data-bs-placement="top" title="End Call">
                  <img src="/assets/icons/phone.svg" alt="" />
                </button>
                <div data-bs-toggle="offcanvas" href="#global-drawer" role="button" aria-controls="offcanvasExample">
                  <button @click="getRecentChat" data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip"
                    data-bs-placement="top" title="Chat">
                    <img src="/assets/icons/chat.svg" alt="" />
                  </button>
                </div>
              </div>




              <div class="navbar navbar-expand-lg ">
                <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
                  <ul class="navbar-nav" style="background-color: transparent; color:white">
                    <li>
                      <div class="cols">
                        <h1>{{ interviewData?.duration }}</h1>
                        <div class="right-dtls">
                          <label style="color: white">MINUTES</label>
                          <p>Duration</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <h1>15</h1>
                        <div class="right-dtls">
                          <label style="color: white">AVERAGE</label>
                          <p>Questions</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <div class="right-dtls">
                          <label style="color: white">JOB TITLE</label>
                          <p>{{ jobTitle }}</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div class="cols">
                        <div class="right-dtls">
                          <label style="color: white">COMPANY</label>
                          <p>{{ companyName }}</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
                      <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
                        fill="black" />
                    </svg>
                  </button>
                </div>
              </div>



            </div>

          </div>
          <div class="bottom-text"><span>© Powered</span> by Nenzy.ai</div>
        </div>
      </div>
    </div>
    </div>
  </div>

  <!-- Close Interview Modal Start -->
  <div class="modal fade sure-modal" id="warnBeforeModal" tabindex="-1" aria-labelledby="warnBeforeModal"
    aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <button type="button" class="close-btn" data-bs-dismiss="modal" aria-label="Close">
          <img src="/assets/icons/close.svg" />
        </button>
        <div class="modal-body">
          <div class="animation-circle">
            <Vue3Lottie animationLink="/lottie-files/sure.json" />
          </div>
          <h2>Are you sure?</h2>
          <p>If you switch tabs again, the interview will be automatically submitted.</p>
        </div>
        <div class="modalfooter">
          <MazBtn @click="closeWarnModal" data-bs-dismiss="modal" color="transparent" outline size="lg">Back</MazBtn>
          <MazBtn @click="endInterview" color="black" size="lg">Yes, Cancel it</MazBtn>
        </div>
      </div>
    </div>
  </div>
  <!-- Close Interview Modal End -->

  <!-- Submit Interview Modal Start -->
  <!-- <div class="modal fade sure-modal" id="submitInterview" tabindex="-1" aria-labelledby="submitInterviewLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-body">
          <div class='animation-circle'>
            <Vue3Lottie animationLink="/lottie-files/cheers.json" />
          </div>
          <h2>Thank you!</h2>
          <p>Your interview is complete and all the answers have been submitted!</p>
        </div>
        <div class="modalfooter">
          <MazBtn @click="endInterview" color="black" size='lg' data-bs-dismiss="modal offcanvas">Okay</MazBtn>
        </div>
      </div>
    </div>
  </div> -->
  <!-- Submit Interview Modal End -->

  <div class="offcanvas global-drawer chatdrawer-right offcanvas-end" tabindex="-1" id="global-drawer"
    aria-labelledby="offcanvasExampleLabel">
    <div class="offcanvas-body scrollable">
      <div class="off-body-inner">
        <div class="chatAi-sider">
          <div class="chatboatInner">
            <ul>
              <li v-for="(qna, index) in conversationChat" :key="index"
                :class="qna?.role === 'interviewer' ? 'chat-left' : 'chat-right'">
                <div class="chatuser-img">
                  <img v-if="qna?.role === 'interviewer'" src='public/assets/ai-audio.png' alt='ChatImage' />
                  <MazAvatar v-else :caption="userName" size="0.7rem" />
                </div>
                <div class="chatlist">
                  <div class="message-box">
                    {{ qna?.text }}
                  </div>
                </div>
                <small class='time-row'>{{ new Date().toLocaleString('en-US', {
                  hour: 'numeric', hour12: true,
                  minute: 'numeric'
                  }) }}</small>
              </li>
              <li class='end-divider' v-if="this.interviewEnded">
                <hr />
                <div class='end-text'>INTERVIEW END</div>
              </li>
            </ul>
          </div>
          <div class="message-bottom">
            <div class="messagebottom-left">
              <MazBtn size="sm" color="transparent" outline rounded class="plus-icon"
                data-bs-custom-class="chatattach-tooltip" data-bs-toggle="tooltip" data-bs-placement="top" title='<div class="text-start">
                        <div class="attach-btn"><img src="\icons\file.svg" alt=""> Files</div>
                        <div class="attach-btn"><img src="\icons\image.svg" alt=""> Image </div>
                        <div class="attach-btn"><img src="\icons\video.svg" alt=""> Video</div>
                    </div>' data-bs-html="true">
                <img src="/assets/plus.svg" alt="" />
              </MazBtn>
              <div class="ver-line"></div>
              <input @keydown.enter="onAnswerSubmit" v-model="answer" placeholder="Enter here.." id="chat-input"
                :disabled="disableUserInput || interviewEnded || interviewEndedDueToTimeOut" />
            </div>
            <div class="messagebottom-right">
              <MazBtn @click="onAnswerSubmit" size="sm" color="black" icon="arrow-left-white">
                <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M9.09702 4.5203C9.09702 4.40742 9.07453 4.29566 9.03087 4.19155C8.9873 4.08768 8.92353 3.9935 8.84325 3.9145L5.15072 0.245945L5.14918 0.244447C4.98871 0.0877316 4.77331 0 4.54901 0C4.32472 0 4.1093 0.0877229 3.94883 0.24444L0.253711 3.91456C0.173464 3.99355 0.10971 4.0877 0.0661554 4.19155C0.0224991 4.29564 0 4.4074 0 4.5203C0 4.63321 0.0224991 4.74496 0.0661554 4.84905C0.109817 4.95316 0.173779 5.04752 0.254306 5.12664L0.255845 5.12814C0.417854 5.28459 0.634275 5.37204 0.859505 5.37204C1.08473 5.37204 1.30118 5.28462 1.46319 5.12816L3.69351 2.90793V14.6293L3.69352 14.6309C3.695 14.8583 3.78627 15.0759 3.94747 15.2363C4.10866 15.3967 4.32709 15.4869 4.55449 15.4873C4.66707 15.4873 4.77853 15.465 4.88241 15.4215C4.98627 15.3781 5.08049 15.3145 5.15957 15.2344C5.23865 15.1542 5.30102 15.0592 5.34307 14.9547C5.38488 14.8509 5.40577 14.7397 5.40451 14.6278V2.90666L7.64039 5.12575L7.64183 5.12716C7.80231 5.28388 8.01772 5.37161 8.24201 5.37161C8.46631 5.37161 8.68225 5.28335 8.84272 5.12664C8.92324 5.04752 8.98721 4.95316 9.03087 4.84905C9.07453 4.74495 9.09702 4.63319 9.09702 4.5203Z"
                    fill="white" />
                </svg>
              </MazBtn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "aos/dist/aos.css";
import {
  greetCandidate,
  sendAudioToWhisper,
  generateInterviewQuestion,
  convertTextToSpeech,
} from "~/services/audioChat";
import { generateEvaluation } from "~/services/qna";
import {
  getInterviewDetails,
  sendInterviewAttendedEmail,
  updateInterviewStatus,
} from "~/services/interview";

export default {
  data() {
    return {
      jobId: this.$route.query.jobId || "",
      companyName: this.$route.query.name || "",
      jobTitle: this.$route.query.title || "",
      candidateId: this.$route.query.candidateId || "",
      greeting: "",
      userName: this.$route.query.userName || "",
      interviewData: {},
      conversationChat: [],
      nextQuestion: "",
      interviewEnded: false,
      transcript: "",
      answer: "",
      isNenzySpeaking: true,
      speechSupported: true,
      isCandidateSpeaking: false,
      isNenzyThinking: false,
      displayedText: "",
      typingSpeed: 30,
      isCameraOn: true,
      mediaAudioRecorder: null,
      recordedBlobs: [],
      transcriptions: [],
      mediaVideoStream: null,
      countdownMinutes: 59,
      countdownSeconds: 59,
      countdownInterval: null,
      remainingPercentage: 100,
      modalInstance: null,
      warnCount: 0,
      isLoading: false,
      disableUserInput: false,
      currentAudio: null,
      email: "",
      errorMesaage: ""
    };
  },

  async mounted() {
    this.isLoading = true;
    if (!this.jobId || !this.candidateId) {
      this.$router.push("/");
    }

    const ended = localStorage.getItem("ended")
    if (ended) {
      this.interviewEnded = true
      this.$router.push("/candidate")
      this.isLoading = false
      localStorage.removeItem("storedCountdownState")
    }

    this.interviewData = await greetCandidate(this.jobId, this.candidateId);
    this.greeting = this.interviewData?.nextQuestion;
    this.conversationChat = this.interviewData?.data?.conversationChat;

    this.interviewData = await getInterviewDetails(
      this.jobId,
      this.candidateId
    );

    if (this.interviewData.rating) {
      this.$router.push("/chat/callend")
      this.errorMesaage = "Interview is already done for the candidate"
      setTimeout(() => {
        this.closeToaster()
      }, 4000)
    }

    setTimeout(() => {
      const isGreeted = localStorage.getItem("isGreeted");
      if (!isGreeted) {
        this.greetCandidateBeforeInterview();
      } else {
        this.isNenzySpeaking = false;
      }
    }, 1000);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Your browser doesn't support audio recording.");
      }
      const videoStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      const audioStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      this.$refs.video.srcObject = videoStream;
      //Small Devices
      this.$refs.videosm.srcObject = videoStream;
      this.mediaVideoStream = videoStream;
      this.mediaAudioRecorder = new MediaRecorder(audioStream);
    } catch (error) {
      console.error("Error accessing media devices.", error);
      alert("Could not access camera/microphone. Please check permissions.");
    }

    this.email = JSON.parse(localStorage.getItem("user")).email

    this.updateProgressBar(this.remainingPercentage);

    const storedCountdownState = localStorage.getItem("countdownState");
    if (storedCountdownState) {
      const { minutes, seconds, startTime } = JSON.parse(storedCountdownState);
      const elapsedTime = Math.floor((new Date().getTime() - startTime) / 1000);

      let totalElapsedSeconds = minutes * 60 + seconds - elapsedTime;
      this.countdownMinutes = Math.floor(totalElapsedSeconds / 60);
      this.countdownSeconds = totalElapsedSeconds % 60;
    }

    this.startCountdown();

    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.forEach((tooltipTriggerEl) => {
      new bootstrap.Tooltip(tooltipTriggerEl, {
        trigger: "hover",
      });
    });

    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    window.addEventListener("beforeunload", this.handleBeforeUnload);
    window.addEventListener("unload", this.handlePageUnload);
    window.addEventListener("blur", this.handleWindowBlur);
    this.isLoading = false;
  },

  watch: {
    remainingPercentage(newValue) {
      this.updateProgressBar(newValue);
    },
    nextQuestion(newValue) {
      if (newValue && !this.isCandidateSpeaking && !this.isNenzyThinking) {
        setTimeout(() => {
          this.typeWriterEffect(this.nextQuestion);
        }, 2000);
      }
    }
  },



  methods: {
    async greetCandidateBeforeInterview() {
      try {
        this.isNenzySpeaking = true;
        this.typeWriterEffect(this.greeting);
        const audioArray = await convertTextToSpeech(this.greeting);
        const audioBlob = new Blob([audioArray], { type: 'audio/mp3' });
        const audioUrl = URL.createObjectURL(audioBlob);
        this.currentAudio = new Audio(audioUrl);
        this.currentAudio.volume = 1.0;
        this.currentAudio.play();
        this.currentAudio.onended = () => {
          this.isNenzySpeaking = false;
          localStorage.setItem("isGreeted", "true")
        };
      } catch (error) {
        alert('Error generating speech' + error.message);
        this.isNenzySpeaking = false;
      }
    },

    async askNextQuestionGPT(nextQuestion) {
      if (!this.isNenzySpeaking) {
        try {
          this.isNenzyThinking = false;
          this.isNenzySpeaking = true;
          this.displayedText = "";
          const audioArray = await convertTextToSpeech(nextQuestion);
          const audioBlob = new Blob([audioArray], { type: 'audio/mp3' });
          const audioUrl = URL.createObjectURL(audioBlob);
          this.currentAudio = new Audio(audioUrl);
          this.currentAudio.volume = 1.0;
          this.currentAudio.play();
          this.currentAudio.onended = () => {
            this.isNenzySpeaking = false;
          };
        } catch (error) {
          console.error('Error generating speech:', error.message);
          this.isNenzySpeaking = false;
        }
      } else {
        console.warn("Speech generation is already in progress.");
      }
    },

    stopAudio() {
      if (this.currentAudio) {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.isNenzySpeaking = false;
      }
    },

    toggleRecording() {
      if (!this.mediaAudioRecorder) {
        console.error("MediaAudioRecorder not initialized");
        return;
      }
      if (this.isNenzySpeaking) {
        console.error("Cannot record while Nenzy is speaking");
        return;
      }
      if (this.mediaAudioRecorder.state === "recording") {
        this.stopRecording();
      } else {
        this.recordCandidate();
      }
    },

    toggleCamera() {
      this.isCameraOn = !this.isCameraOn;
      this.mediaVideoStream
        .getVideoTracks()
        .forEach((track) => (track.enabled = this.isCameraOn));
    },

    recordCandidate() {
      this.isNenzySpeaking = false;
      this.isCandidateSpeaking = true;
      this.mediaAudioRecorder.start();
      this.mediaAudioRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.recordedBlobs.push(event.data);
        }
      };
      console.log("MediaAudioRecorder started");
    },

    stopRecording() {
      this.isCandidateSpeaking = false;
      this.isNenzyThinking = true;
      this.mediaAudioRecorder.stop();
      this.mediaAudioRecorder.onstop = async () => {
        console.log("MediaAudioRecorder stopped");
        const blob = new Blob(this.recordedBlobs, { type: "audio/mp3" });
        this.transcript = await sendAudioToWhisper(blob); // any time this sendAudioToWhisper shoots up, we will be cooked
        const interviewData = await generateInterviewQuestion(
          this.jobId,
          this.candidateId,
          this.transcript
        );
        this.nextQuestion = interviewData?.nextQuestion;
        this.askNextQuestionGPT(this.nextQuestion);
        this.conversationChat = interviewData?.data?.conversationChat;
        console.log(this.transcript);
        this.transcriptions.push(this.transcript);
      };
      this.recordedBlobs = [];
    },

    async getRecentChat() {
      this.isNenzySpeaking = false;
    },

    async onAnswerSubmit() {
      if (this.answer) {
        this.conversationChat.push({
          role: 'candidate',
          text: this.answer
        })
        this.$nextTick(() => {
          this.scrollToBottom();
        });
        this.isNenzySpeaking = false;
        this.disableUserInput = true;
        this.interviewData = await generateInterviewQuestion(
          this.jobId,
          this.candidateId,
          this.answer
        );
        this.answer = ""
        this.conversationChat = this.interviewData?.data?.conversationChat;
        this.disableUserInput = false;
      }
      this.$nextTick(() => {
        this.scrollToBottom();
      });
      document.getElementById("chat-input").focus();
      this.$nextTick(() => {
        this.scrollToBottom();
      });
    },

    startCountdown() {
      this.countdownInterval = setInterval(() => {
        if (this.countdownSeconds > 0) {
          this.countdownSeconds--;
        } else if (this.countdownMinutes > 0) {
          this.countdownSeconds = 59;
          this.countdownMinutes--;
        } else if (this.interviewEndedDueToTimeOut) {
          this.countdownSeconds = 0;
          this.countdownMinutes = 0;
          console.log("interview ended officially");
          clearInterval(this.countdownInterval);
          this.endInterview();
        }
        this.updateRemainingPercentage();
      }, 1000);
      setTimeout(() => {
        localStorage.setItem(
          "countdownState",
          JSON.stringify({
            minutes: this.countdownMinutes,
            seconds: this.countdownSeconds,
            startTime: new Date().getTime(),
          })
        );
      }, 10000);
    },

    async handleSubmitInterview() {
      this.interviewEnded = true
      await this.endInterview()
    },


    // openSubmitInterviewModal() {
    //   const modalElement = document.getElementById('submitInterview');
    //   if (modalElement) {
    //     const modalInstance = new bootstrap.Modal(modalElement);
    //     modalInstance.show();
    //     this.interviewEnded = true
    //     localStorage.setItem("ended", true)
    //   }
    // },

    // closeSubmitInterviewModal() {
    //   const modalElement = document.getElementById('submitInterview');
    //   if (modalElement) {
    //     const modalInstance = new bootstrap.Modal(modalElement);
    //     modalInstance.hide();
    //   }
    //   const backdrop = document.querySelector('.modal-backdrop');
    //   if (backdrop) {
    //     backdrop.remove();
    //   }
    // },

    async handleUpdateInterviewStatus() {
      console.log(this.interviewData?._id, false)
      await updateInterviewStatus(this.interviewData?._id, false);
    },

    async handleBeforeUnload(event) {
      event.returnValue = '';
      event.preventDefault();
    },

    handlePageUnload() {
      this.interviewEnded = true;
      localStorage.setItem("ended", "true");
      clearInterval(this.countdownInterval);
      this.closeWarnModal()
    },

    openWarnModal() {
      const modalElement = document.getElementById("warnBeforeModal");
      if (modalElement) {
        const modalInstance = new bootstrap.Modal(modalElement);
        modalInstance.show();
      }
    },

    closeWarnModal() {
      const modalElement = document.getElementById("warnBeforeModal");
      if (modalElement) {
        const modalInstance = new bootstrap.Modal(modalElement);
        modalInstance.hide();
      }
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) {
        backdrop.remove();
      }
    },

    handleVisibilityChange() {
      if (document.hidden) {
        if (this.warnCount <= 1) {
          this.openWarnModal();
          this.warnCount++;
        } else {
          this.endInterview();
          this.interviewEnded = true
        }
      }
    },

    handleWindowBlur() {
      if (!this.interviewEnded) {
        if (this.warnCount <= 1) {
          this.openWarnModal();
          this.warnCount++;
        } else {
          this.endInterview();
          this.interviewEnded = true
        }
      }
    },

    async endInterview() {
      if (this.interviewEnded) {
        this.isLoading = true;
        localStorage.setItem("ended", true)
        this.stopAudio()
        localStorage.removeItem("countdownState");
        await generateEvaluation(
          this.jobId,
          this.candidateId,
          this.questionsAndAnswers
        );
        await this.handleUpdateInterviewStatus();
        this.isLoading = false;
        this.interviewEnded = true;
        this.countdownMinutes = 0;
        this.countdownSeconds = 0;
        clearInterval(this.countdownInterval);
        console.log("interview ended");
        this.closeWarnModal()
        await sendInterviewAttendedEmail(this.email, this.companyName)
        this.$router.push("/chat/callend");
      }
    },

    scrollToBottom() {
      const container = this.$refs.chatboatInner;
      container.scrollTop = container.scrollHeight;
    },

    updateRemainingPercentage() {
      const totalSeconds = (this.countdownMinutes * 60) + this.countdownSeconds;
      const totalDuration = (this.interviewDetails?.data?.duration ?? 60) * 60;

      if (totalDuration > 0) {
        this.remainingPercentage = Math.floor((totalSeconds / totalDuration) * 100);
      } else {
        this.remainingPercentage = 0;
      }
    },

    updateProgressBar(value) {
      $(".progress").each(function () {
        const left = $(this).find('.progress-left .progress-bar');
        const right = $(this).find('.progress-right .progress-bar');

        if (value > 0) {
          if (value <= 50) {
            right.css('transform', `rotate(${percentageToDegrees(value)}deg)`);
          } else {
            right.css('transform', 'rotate(180deg)');
            left.css('transform', `rotate(${percentageToDegrees(value - 50)}deg)`);
          }
        }
      });

      function percentageToDegrees(percentage) {
        return (percentage / 100) * 360;
      }
    },

    stopAllMediaTracks() {
      if (this.mediaVideoStream) {
        this.mediaVideoStream.getTracks().forEach(track => track.stop());
      }
      if (this.mediaAudioRecorder && this.mediaAudioRecorder.stream) {
        this.mediaAudioRecorder.stream.getTracks().forEach(track => track.stop());
      }
    },

    typeWriterEffect(questionText) {
      let i = 0;
      const question = questionText;

      const typing = () => {
        if (i < question.length) {
          this.displayedText += question.charAt(i);
          i++;
          setTimeout(typing, this.typingSpeed);
        }
      };
      typing();
    }
  },

  computed: {
    formattedMinutes() {
      return this.countdownMinutes.toString().padStart(2, "0");
    },
    formattedSeconds() {
      return this.countdownSeconds.toString().padStart(2, "0");
    },
    interviewEndedDueToTimeOut() {
      return this.countdownMinutes <= 0 && this.countdownSeconds <= 0;
    },
  },

  beforeUnmount() {
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );
    window.removeEventListener("beforeunload", this.handleBeforeUnload);
    window.removeEventListener("blur", this.handleWindowBlur);
    window.removeEventListener("unload", this.handlePageUnload);
    this.closeWarnModal()
    this.stopAllMediaTracks();
    clearInterval(this.countdownInterval);
  },

  beforeRouteLeave(to, from, next) {
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );
    window.removeEventListener("beforeunload", this.handleBeforeUnload);
    window.removeEventListener("blur", this.handleWindowBlur);
    window.removeEventListener("unload", this.handlePageUnload);
    localStorage.removeItem("countdownState");
    localStorage.removeItem("ended")
    clearInterval(this.countdownInterval);
    this.stopAllMediaTracks();
    next();
  },
};
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}

.video-area {
  transform: scaleX(-1);
}

.button-wrapper {
  position: relative;
  display: inline-block;

  button {
    margin-right: 10px;
  }

  .custom-tooltip {
    position: absolute;
    top: -40px;
    left: 40%;
    transform: translateX(-50%);
    background-color: rgba(1, 1, 1, 0.49);
    border-radius: 15px;
    color: white;
    padding: 4px 10px;
    min-width: 60px;
    font-size: 13px;
    text-align: center;
    white-space: nowrap;
    z-index: 10;
  }
}
</style>

<style scoped lang="scss">
.video-bottom-bar {
  display: flex;
  justify-content: center;
  margin: 10px 0;
}

.action-button {
  background-color: #FF6641;
  color: white;
  border-radius: 70px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px 70px;
}

.interactive-button:hover {
  cursor: pointer;
  cursor: url("/assets/icons/pointer.cur"), pointer;
  transform: scale(1.03);
  box-shadow: 0 0 25px rgba(0.25, 0.25, 0.25, 0.25);
  transition: box-shadow 0.3s;
}
.action-button.candidate-speaking {
  background-color: #010101;
}

.action-button.thinking,
.action-button.speaking {
  background-color: rgba(255, 255, 255, 0.25);
  
    .button-text {
      color: #010101 !important;
      opacity: 1 !important;
    }
  }
  
  .icon {
    margin-right: 5px;
  }
  
  .button-text {
    font-size: 19px;
  }
  
  @media (max-width: 576px) {
    .action-button {
      width: 100%;
      height: 50px;
      font-size: 16px;
    }
  }
  
  @media (min-width: 991px) {
  .question-box {
    background-color: rgba(255, 255, 255, 0.6);
      padding: 25px 60px;
      border-radius: 10px;
      text-align: center;
      overflow-y: auto;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      scrollbar-width: thin;
      height: fit-content;
      max-height: 200px;
      font-size: 18px;
      text-align: center;
      }
    }

      @media (max-width: 990px) {
        .question-box {
          text-align: center;
          overflow-y: auto;
          scrollbar-width: thin;
          height: fit-content;
          max-height: 200px;
          font-size: 16px;
          text-align: center;
      }

      .action-button {
        padding: 5px 15px;
        width: fit-content;
        margin:0 auto;
      }
  }

      


.question-box::-webkit-scrollbar {
  width: 8px;
}

.question-box::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  border-radius: 10px;
}

.question-box::-webkit-scrollbar-track {
  background: transparent;
}

</style>
