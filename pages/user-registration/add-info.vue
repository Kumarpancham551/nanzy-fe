<template>
  <transition name="toast-fade">
    <div v-if="responseText" class="my-custom-toast toast-error">
      <div @click.prevent="closeToaster" class="close-icon">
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
          <img v-if="infoSuccess" src="/icons/toast/success.svg" alt="" />
          <img v-else src="/icons/toast/error.svg" alt="" />
        </div>
        <div>
          <h3>{{ errorMesaage }}</h3>
          <p>{{ responseText }}</p>
        </div>
      </div>
    </div>
  </transition>

  <div v-if="isLoading" class="fullscreen-loader">
    <client-only>
      <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </client-only>
  </div>
  <div class="login-page-outer">
    <NuxtLink class="close-btn-right usertype-close" to="/home"></NuxtLink>
    <div class="steps-page addcompany-details">
      <div class="choose-option">
        <div class="step-select">
          <img class="step-select-img" src="/assets/login-user.png" />
          <h3>What’s your company name?</h3>
          <p class="mb-4">
            Enter company or your name for easy recognition by job seekers.
          </p>
          <div class="chs-input">
            <MazInput
              v-model="form.name"
              placeholder="Google Inc"
              :error="v$.name.$error"
              @blur="v$.name.$touch"
            />
            <span v-if="v$.name.$errors[0]?.$message" class="error-text">
              {{ v$.name.$errors[0].$message }}
            </span>
          </div>
          <div class="form-group">
            <label class="form-label">Website URL</label>
            <div class="form-item websiteurl-input">
              <MazInput
                v-model="form.websiteUrl"
                placeholder="www.example.com"
                color="black"
                :error="v$.websiteUrl.$error"
              >
                <template #left-icon>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.99707 20.001C4.48486 20.001 0 15.5146 0 10.001C0 4.48633 4.48486 0 9.99707 0C15.5112 0 19.9976 4.48633 19.9976 10.001C19.9976 15.5146 15.5112 20.001 9.99707 20.001ZM8.07861 13.2451C8.50244 14.7412 9.18604 15.5967 10.0029 15.6543C10.7134 15.6514 11.416 14.751 11.8818 13.2451H8.07861ZM12.7324 13.2451C12.5366 14.0088 12.2134 14.7236 11.7729 15.3701C12.916 14.9863 13.9253 14.2324 14.6138 13.2451H12.7324ZM5.34375 13.2461C6.01025 14.2344 7.00488 14.9766 8.14453 15.3359C7.71338 14.6934 7.40723 13.9902 7.23389 13.2451L5.34375 13.2461ZM12.9214 7.56934C13.2207 9.18262 13.2207 10.8184 12.9214 12.4316H15.0918C15.8218 10.8857 15.8223 9.11328 15.0918 7.56934H12.9214ZM7.88672 7.56934C7.59424 9.18262 7.59424 10.8184 7.88672 12.4316H12.0908C12.4102 10.8193 12.4102 9.18359 12.0908 7.56934H7.88672ZM4.88525 7.56934C4.18359 9.11328 4.18359 10.8857 4.88525 12.4316H7.05615C6.78076 10.8174 6.78076 9.18164 7.05615 7.56934H4.88525ZM10 4.34473C9.18311 4.41016 8.50098 5.2666 8.07861 6.75586H11.8818C11.438 5.30371 10.6997 4.35645 10 4.34473ZM11.7729 4.63477C12.2178 5.28418 12.541 5.99805 12.7324 6.75586H14.6138C13.9229 5.76953 12.9141 5.01562 11.7729 4.63477ZM8.13672 4.66309C6.99756 5.02637 6.00293 5.76953 5.33789 6.75586H7.23389C7.40918 6.00488 7.71387 5.30078 8.13672 4.66309Z"
                      fill="#010101"
                    />
                  </svg>
                </template>
              </MazInput>
              <span
                v-if="v$.websiteUrl.$errors[0]?.$message"
                class="error-text"
              >
                {{ v$.websiteUrl.$errors[0]?.$message }}
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">
              Upload Logo
              <span class="optional-text">(Optional)</span>
            </label>

            <div class="logo-upload-section">
              <div class="logo-placeholder" @click="triggerFileInput">
                <div class="logo-circle" :class="{ 'has-image': logoPreview }">
                  <img
                    v-if="logoPreview"
                    :src="logoPreview"
                    alt="Company logo"
                    class="uploaded-logo"
                    @load="onImageLoad"
                    @error="onImageError"
                  />
                  <div v-else class="placeholder-content">
                    <span class="logo-text">LOGO</span>
                    <span class="placeholder-text">PLACEHOLDER</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="upload-button"
                @click="triggerFileInput"
              >
                {{ form.logo ? 'Change' : 'Upload' }}
              </button>

              <input
                type="file"
                ref="fileInput"
                accept="image/*"
                style="display: none"
                @change="handleFileChange"
              />
            </div>

            <span v-if="v$.logo.$errors[0]?.$message" class="error-text">
              {{ v$.logo.$errors[0]?.$message }}
            </span>
          </div>
        </div>
      </div>
      <div class="steps-navigation-fixed">
        <div class="stepper-stripe">
          <span class="stripe-black" style="width: 25%"></span>
        </div>
        <div class="btn-group">
          <div class="btn-group-inner">
            <NuxtLink to="/choose">
              <MazBtn color="transparent" left-icon="arrow-left-black"
                >Back</MazBtn
              >
            </NuxtLink>
            <NuxtLink :to="nextStepLink">
              <MazBtn
                color="black"
                right-icon="arrow-right-white"
                @click.prevent="submit"
                >Next</MazBtn
              >
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import useVuelidate from '@vuelidate/core'
import { required, helpers } from '@vuelidate/validators'
import { addInfo } from '~/services/company'
import axios from 'axios'
import { useRuntimeConfig } from '#app'
import Cookies from 'js-cookie'
import { getUserDetails } from '~/services/utils'
import debounce from 'lodash/debounce'

const router = useRouter()
const config = useRuntimeConfig()

const form = reactive({
  name: null,
  websiteUrl: null,
  logo: null,
  ownerId: null,
})
const responseText = ref('')
const errorMesaage = ref('')
const isLoading = ref(false)
const infoSuccess = ref(false)

const logoPreview = ref(null)
const fileInput = ref(null)
const nextStepLink = ref('#')

const MAX_FILE_SIZE = 500 * 1024 // 500KB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/pjpeg']

// Custom URL validator with auto-prepend
const isValidUrl = helpers.withMessage('Must be a valid URL.', (value) => {
  if (!value) return false
  try {
    const input = value.trim()
    const full = input.match(/^https?:\/\//i) ? input : 'https://' + input
    new URL(full)
    return true
  } catch {
    return false
  }
})

const isNameAvailable = helpers.withAsync(
  helpers.withMessage(
    // Dynamically return the API error message
    (_, __, ctx) => ctx?.$apiMessage || 'Invalid company name.',
    async (value, vm, ctx) => {
      if (!value) return false

      try {
        const res = await axios.post(
          `${config.public.apiUrl}/check-company-availability`,
          { name: value },
          { withCredentials: true }
        )

        if (!res?.data?.success) {
          ctx.$apiMessage = res.data.message || 'Company name already exists.'
          return false
        }

        ctx.$apiMessage = res.data.message || 'Company name is available.'
        return true
      } catch (e) {
        ctx.$apiMessage =
          e?.response?.data?.message || 'Something went wrong while checking.'
        return false
      }
    }
  )
)

// Vuelidate rules
const rules = {
  name: { required, isNameAvailable },
  websiteUrl: { required, isValidUrl },
  logo: { required },
}

const v$ = useVuelidate(rules, form)

onMounted(() => {
  const token = Cookies.get('access_token')
  if (!token) {
    router.push('/user-registration/login')
    return
  }

  const isCompanyCreated = localStorage.getItem('isCompanyCreated')
  if (isCompanyCreated) {
    router.push('/dashboard')
    return
  }
})

// Preprocess URL before validating or submitting
watch(
  () => form.websiteUrl,
  (val) => {
    if (val && !val.match(/^https?:\/\//i)) {
      form.websiteUrl = 'https://' + val.trim()
    }
  }
)

watch(
  () => form.name,
  debounce(async (val) => {
    if (val?.trim()) {
      await v$.value.name.$validate()
    }
  }, 600)
)

const triggerFileInput = () => {
  v$.value.logo.$error
  fileInput.value.value = null
  fileInput.value.click()
}

const handleFileChange = (event) => {
  const file = event.target.files[0]

  if (!file) return

  const isValidType = ALLOWED_TYPES.includes(file.type)
  const isValidSize = file.size <= MAX_FILE_SIZE

  if (!isValidType) {
    infoSuccess.value = true
    responseText.value = 'Only PNG, JPG, and JPEG formats are allowed.'
    form.logo = null
    logoPreview.value = null
    setTimeout(() => {
      closeToaster()
    }, 4000)
    return
  }

  if (!isValidSize) {
    infoSuccess.value = true
    responseText.value = 'Max file size is 500KB.'
    form.logo = null
    logoPreview.value = null
    setTimeout(() => {
      closeToaster()
    }, 4000)
    return
  }

  form.logo = file // Store for FormData

  // Preview image
  const reader = new FileReader()
  reader.onload = (e) => {
    logoPreview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

const onImageLoad = () => {
  console.log('Image loaded.', form.logo)
}

const onImageError = () => {
  console.error('Failed to load logo image.')
  logoPreview.value = null
  form.logo = null
}

async function submit() {
  v$.value.$touch()
  if (v$.value.$invalid) {
    return
  }

  try {
    isLoading.value = true
    localStorage.setItem('companyName', form.name)
    localStorage.removeItem('isCompanyCreated')

    let user = localStorage.getItem('user')
    if (user) {
      user = JSON.parse(user)
      form.ownerId = user._id
    }

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('websiteUrl', form.websiteUrl)
    formData.append('ownerId', form.ownerId)
    if (form.logo) {
      formData.append('logo', form.logo)
    }

    const { message, success, response } = await addInfo(formData)
    if (success) {
      infoSuccess.value = true
      errorMesaage.value = 'Company info added successfully!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
      localStorage.setItem('isCompanyCreated', 'true')
      const { userDetails, employeeDetails } = await getUserDetails(
        form.ownerId
      )

      localStorage.setItem('role', btoa(response.owner.role))
      localStorage.setItem('companyEmployee', JSON.stringify(employeeDetails))
      localStorage.setItem('companyId', employeeDetails?.companyId)
      router.push({
        name: 'dashboard',
      })
    } else {
      infoSuccess.value = true
      errorMesaage.value = 'Failed to verify!'
      responseText.value = message
      setTimeout(() => {
        closeToaster()
      }, 4000)
    }
    isLoading.value = false
  } catch (error) {
    console.log('Company verify:', error)
  }
}

function closeToaster() {
  responseText.value = ''
}
</script>
<style lang="scss">
.usertype-close {
  background-image: url('data:image/svg+xml,<svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.451 0L4.238 3.213L1.024 0L0 1.025L3.213 4.238L0 7.451L1.024 8.475L4.238 5.262L7.451 8.475L8.475 7.451L5.262 4.238L8.475 1.025L7.451 0Z" fill="%23010101"/></svg>');
  background-repeat: no-repeat;
  background-position: center center;
}

.addcompany-details {
  padding-top: 0 !important;
  .btn-group {
    display: block;
  }
  .btn-group-inner {
    max-width: 560px;
    margin: auto;
    width: 100%;
    justify-content: space-between;
    display: flex;
    align-items: center;
  }
  .chs-input .m-input {
    border-radius: 10px;
    background: rgba(#ffffff, 0.4) !important;

    .m-input-wrapper {
      background: rgba(#ffffff, 0.4) !important;
    }
  }

  .btn-group {
    padding: 1.2rem 1.5rem;
  }

  .step-select-img {
    max-width: 130px;
    margin-bottom: -15px;
  }

  .choose-option {
    padding: 0;
    width: 100%;
    max-width: 520px;
    margin: auto;
    padding: 1.5rem 1.5rem;
    min-height: calc(100vh - 90px);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .websiteurl-input {
    max-width: 320px;
    .m-input-wrapper-left {
      padding-left: 1.1rem;
    }

    .m-input-wrapper-input {
      height: 50px;
    }

    .m-input-input {
      padding-left: 0.8rem;
    }

    .m-input-wrapper {
      background: rgba(#ffffff, 0.4) !important;
      border: 0 !important;

      .m-input-wrapper {
        background: rgba(#ffffff, 0.4) !important;
      }
    }
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-label {
    font-size: 1.15rem;
    font-weight: 500;

    .optional-text {
      font-size: 0.85rem;
      font-weight: 400;
    }
  }

  .logo-upload-section {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .logo-placeholder {
    .logo-circle {
      width: 71px;
      height: 71px;
      border-radius: 50%;
      background-color: #ffffff;
      border: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      overflow: hidden;
      position: relative;

      &.has-image {
        border-color: #010101;
      }

      .placeholder-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;

        .logo-text {
          font-size: 1rem;
          font-weight: 600;
          color: #b3b3b3;
          letter-spacing: 0.5px;
          line-height: 0.8;
        }

        .placeholder-text {
          font-size: 8px;
          color: #b3b3b3;
          letter-spacing: 0.3px;
          font-weight: 500;
        }
      }

      .uploaded-logo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }
    }
  }

  .upload-button {
    padding: 0;
    background: none;
    border: 0;
    border-radius: 8px;
    font-size: 14px;
    color: #696767;
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: underline;

    &:hover {
      border-color: #010101;
      color: #010101;
    }
  }
}
</style>
