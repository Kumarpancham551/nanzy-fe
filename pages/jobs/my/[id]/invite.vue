<template>
  <Vue3Lottie class="succes-animation" animationLink="/lottie-files/job-creation-done.json" :loop="1"  />
  <transition name="toast-fade">
    <div v-if="toastMessage" class="toast" :class="toastType">
      <div @click="closeToast" class="toast__close">
        <svg width="6" height="6" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
        </svg>
      </div>
      <div class="toast__content">
        <div class="toast__icon">
          <img src="/icons/toast/success.svg" alt="" />
        </div>
        <div>
          <h3 class="toast__msg">{{ toastMessage }}</h3>
          <p v-if="toastDescription" class="toast__desc">{{ toastDescription }}</p>
        </div>
      </div>
    </div>
  </transition>

  <div class="jc">
    <div class="jc__container">
      <img
        src="/assets/login-user.png"
        alt="AI Assistant"
        class="jc__avatar"
        loading="lazy"
      />

      <div class="invite__header">
        <h1 class="invite__title">Your job is live 🎉</h1>
        <p class="invite__sub">Share the magic link with job seekers now!</p>
      </div>

      <div class="jc__main">
        <div class="d-flex copy__wrap">
          <MazInput v-model="magicLink" right-icon="copy" />
          <MazBtn class="copy-link-btn" @click="copyTextToClipboard(magicLink)">Copy Link</MazBtn>
        </div>
        <p class="copy__desc">This job will appear in Nenzy's job market. You can also share the link on other platforms if you'd like.</p>

        <div class="invite__toggle">
          <MazSwitch v-model="showPrivateInvites" />
          <span class="invite__toggle-txt">Do you want to invite candidates privately?</span>
        </div>

      
        <div v-if="showPrivateInvites" class="jc__invite">
          <p class="jc__invite-title">Invite candidates privately</p>

          <div class="invite-input">
            <MazInput
              v-model="currentEmail"
              placeholder="Type the email and press Enter to add."
              left-icon="mail"
              @keyup.enter="addEmail" />
          </div>

          <div class="email-tags">
            <div v-for="(email, index) in emails" :key="index" class="email-tag">
              {{ email }}
              <button @click="removeEmail(index)" class="email-tag__remove">
                <svg width="14" height="14" viewBox="0 0 7 7" fill="none">
                  <path d="M0.5 0.5L6.5 6.5M0.5 6.5L6.5 0.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          <MazBtn @click="inviteCandidates" class="jc__invite-btn" color="black">Invite</MazBtn>
        </div>
      </div>
      
    </div>
    <footer class="jc__footer">
        <hr class="step-line">
        <div class="footer-content">
          <div class="social-sharing">
            <span>Share on:</span>
            <ul class="social-ul">
              <li>
                  <NuxtLink @click="shareOnLinkedIn">
                      <img src="/icons/linkedIn.svg" alt="">
                  </NuxtLink>
              </li>
              <li>
                  <NuxtLink @click="shareOnFacebook">
                      <img src="/icons/facebook.svg" alt="">
                  </NuxtLink>
              </li>
              <li>
                  <NuxtLink @click="shareOnTwitter">
                      <img src="/icons/twitter.svg" alt="">
                  </NuxtLink>
              </li>
            </ul>
          </div>

          <MazBtn @click="goToHome" color="black" class="jc__home-btn">
            Go To Home
          </MazBtn>
        </div>

      </footer>
  </div>
</template>

<script setup lang="ts">
import { inviteNewCandidates } from '~/services/jobs'

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

const showPrivateInvites = ref(false)
const currentEmail = ref('')
const emails = ref<string[]>([])
const toastMessage = ref('')
const toastDescription = ref('')
const toastType = ref('toast-success')
const jobTitle = ref('')

// Generate magic link based on current domain and job ID
const magicLink = computed(() => {
  const baseUrl = config.public.baseUrl || window.location.origin
  return `${baseUrl}/jobs/${route.params.id}`
})

// Get job title from route query
jobTitle.value = route.query.title?.toString() || ''

const addEmail = () => {
  const email = currentEmail.value.trim()
  if (email && validateEmail(email)) {
    if (!emails.value.includes(email)) {
      emails.value.push(email)
      currentEmail.value = ''
    } else {
      showToast('Email already added', '', 'toast-error')
    }
  } else if (email) {
    showToast('Invalid email format', '', 'toast-error')
  }
}

const removeEmail = (index: number) => {
  emails.value.splice(index, 1)
}

const validateEmail = (email: string) => {
  const regex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/
  return regex.test(email)
}

const copyTextToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    showToast('Link copied to clipboard')
  } catch (err) {
    console.error('Failed to copy text:', err)
    showToast('Failed to copy link', '', 'toast-error')
  }
}

const showToast = (message: string, description: string = '', type: string = 'toast-success') => {
  toastMessage.value = message
  toastDescription.value = description
  toastType.value = type
  
  const timer = setTimeout(() => {
    closeToast()
  }, 3000)

  onBeforeUnmount(() => clearTimeout(timer))
}

const closeToast = () => {
  toastMessage.value = ''
  toastDescription.value = ''
}

const shareOnLinkedIn = () => {
  const text = `🚀 We're Hiring: ${jobTitle.value}\nHello! We're looking for talented ${jobTitle.value} to join our team. Ready for your next challenge? Nenzy, our AI-powered interviewer, will conduct a live interview.\n\n🔗 Interview now:`
  const shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(magicLink.value)}&title=${encodeURIComponent(`We're Hiring: ${jobTitle.value}`)}&summary=${encodeURIComponent(text)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}

const shareOnFacebook = () => {
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(magicLink.value)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}

const shareOnTwitter = () => {
  const text = `🚀 We're Hiring: ${jobTitle.value}\nHello! We're looking for talented ${jobTitle.value} to join our team. Ready for your next challenge? Nenzy, our AI-powered interviewer, will conduct a live interview.\n\n🔗 Interview now: ${magicLink.value}`
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}

const goToHome = () => {
  router.push('/dashboard')
}

const inviteCandidates = async () => {
  if (emails.value.length === 0) {
    showToast('Please add at least one email', '', 'toast-error')
    return
  }
  
  try {
    const response = await inviteNewCandidates(
      route.params.id as string, // jobId from route params
      emails.value,              // array of emails
    )

    if (response.success) {
      showToast(response.message || 'Invitations sent successfully')
      emails.value = []
    } else {
      showToast(response.message || 'Failed to send invitations', '', 'toast-error')
    }
  } catch (error) {
    console.error('Error sending invitations:', error)
    showToast(
      error?.message || 'Failed to send invitations', 
      '', 
      'toast-error'
    )
  }
}
</script>

<style scoped>
.jc {
    background: linear-gradient(180deg, #E4F0F8 0%, #F7E1D7 100%) 0% 0% no-repeat;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.jc__container {
    margin: 0 auto;
    flex: 1;
    display: flex;
    flex-direction: column;
    /* min-height: 100vh;  */
}

.jc__avatar {
    width: 100%;
    max-width: 120px;
    height: auto;
    margin-top: 10vh;
}

.jc__main {
    flex: 1 1 auto; /* Grow to fill but shrink if content is less */
    min-height: 0; /* Prevent scroll issue due to flex */
}

/* Responsive */
@media (max-width: 768px) {
    .jc__container { margin: 0 5vw; }
    .jc__prog-bg { left: -5vw; }
    .jc__avatar { max-width: 90px; margin-top: 5vh; }
}

.copy__wrap {
  gap: 10px;
  margin-bottom: 15px;
  height: 60px;
}

.copy__wrap .m-input {
  width: 100%;
  height: 60px;
  border-color: #FFFFFF99;
  border-radius: 4px;
}

.copy__wrap .m-input-wrapper {
  padding: 0 20px !important;
}

.copy__wrap .m-input-input {
  height: 60px !important;
  padding: 19px !important;
  font-size: 18px;
  color: #2049D1 !important;
}

.copy__wrap .m-btn {
  background-color: #FF6641 !important;
  font-size: 14px;
}

.invite__toggle {
  height: 49px;
  margin: 15px 0;
}

.invite__toggle-txt {
  margin-left: 10px;
  font-weight: 300;
  font-size: 16px;
}
.jc__invite-title {
  font-size: 20px;
  font-weight: 400;
}

.jc__invite-btn {
  margin-top: 10px;
}


.email-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.email-tag {
  position: relative;
  height: 40px;
  padding: 5px 20px;
  background-color: #FFFFFF;
  border-radius: 54px;
  font-size: 12px;
  line-height: 27px;
  box-shadow: 0px 13px 5px 0px #00000007;
}

.email-tag__remove {
  width: 20px;
  height: 20px;
  border-radius: 20px;
  border: 2px solid #fff;
  position: absolute;
  right: -8px;
  top: -8px;
  background: #010101;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all ease-in 0.1s;
}

.email-tag__remove:hover {
  background: #333;
}

.step-line {
  margin: 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  max-width: 650px;
  margin: auto;
  padding: 0 15px;
}

.social-sharing {
  display: flex;
  align-items: center; /* Vertically aligns items */
}

.social-sharing span {
  font-weight: 400;
  font-size: 20px;
}

.social-ul {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0 0 0 10px;
}

.jc__home-btn {
  height: 50px;
  align-self: center;
}

.succes-animation {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  width: 100vw;
  height: 100%;
  overflow: hidden;
  svg {
    width: 100%;
    height: 100%;
  }
}

</style>