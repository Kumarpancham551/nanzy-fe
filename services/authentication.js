import axios from 'axios'
import Cookies from 'js-cookie'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { getUserDetails, updateUser } from './utils'

export const signIn = async (credentials) => {
  const config = useRuntimeConfig()
  const apiUrl = config.public.apiUrl
  const router = useRouter()

  try {
    const loginResponse = await axios.post(
      `${apiUrl}/sign-in-with-email`,
      credentials,
      {
        withCredentials: true,
      }
    )

    const { token, user, subscription } = loginResponse.data
    const isHttp = location.protocol === 'https'
    Cookies.set('access_token', token, { expires: 7, secure: isHttp })

    const { userDetails, employeeDetails } = await getUserDetails(user?._id)

    localStorage.setItem('user', JSON.stringify(userDetails))
    localStorage.setItem('role', btoa(user?.role))
    if (subscription) {
      localStorage.setItem('sub', JSON.stringify(subscription))
    }

    const tempCandidateToken = localStorage.getItem('tempCandidateToken')
    const tempEmployeeToken = localStorage.getItem('tempEmployeeToken')
    const companyId = localStorage.getItem('companyId')

    if (userDetails.role) {
      if (userDetails.role === 'Company') {
        if (employeeDetails) {
          localStorage.setItem(
            'companyEmployee',
            JSON.stringify(employeeDetails)
          )
          localStorage.setItem('isCompanyCreated', 'true')
          if (subscription) {
            localStorage.setItem('sub', JSON.stringify(subscription))
            localStorage.setItem('couponId', subscription?.couponId)
            localStorage.setItem('priceId', subscription?.planId?.priceId)
            localStorage.setItem('sid', subscription.paymentDetails.sessionId)
            localStorage.setItem(
              'customerId',
              subscription.paymentDetails.customerId
            )

            router.push('/dashboard')
          } else {
            router.push('/pricing')
          }
        } else {
          router.push('/choose/company/step-1')
        }
      } else {
        router.push('/candidate')
      }
    } else {
      if (tempCandidateToken) {
        const updatedUser = await updateUser(userDetails._id, 'Candidate')
        localStorage.setItem('user', JSON.stringify(updatedUser))
        router.push(
          `/interview-invitation?token=${tempCandidateToken}&companyId=${companyId}`
        )
      } else if (tempEmployeeToken) {
        const updatedUser = await updateUser(userDetails._id, 'Company')
        localStorage.setItem('user', JSON.stringify(updatedUser))
        router.push(
          `/accept-role?token=${tempEmployeeToken}&companyId=${companyId}`
        )
      } else {
        // router.push('/choose')
        router.push('/user-registration/user-type')
      }
      localStorage.removeItem('tempCandidateToken')
      localStorage.removeItem('tempEmployeeToken')
    }

    return {
      message: loginResponse?.data?.message,
      success: loginResponse?.data?.success,
    }
  } catch (error) {
    console.error('Error signing in:', error)
    return {
      success: false,
      message:
        error.response?.data?.message || 'Sign-in failed. Please try again.',
    }
  }
}

export const signUp = async (credentials) => {
  const config = useRuntimeConfig()
  const router = useRouter()
  const apiUrl = config?.public?.apiUrl
  try {
    const signUpResponse = await axios.post(`${apiUrl}/sign-up`, credentials, {
      withCredentials: true,
    })
    if (signUpResponse?.data?.success) {
      // await signIn({
      //   email: credentials.email,
      //   password: credentials.password,
      // })
      const sharedUser = useState('sharedUser', () => null) // ✅ shared globally
      sharedUser.value = credentials
      router.push('/user-registration/email-verification')
    }
    return {
      message: signUpResponse?.data?.message,
      success: signUpResponse?.data?.success,
    }
  } catch (error) {
    console.error('Error signing up:', error)
    return {
      success: false,
      message:
        error.response?.data?.message || 'Sign-up failed. Please try again.',
    }
  }
}

export const otpVerify = async (credentials) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  try {
    const otpVerifyResponse = await axios.post(`${apiUrl}/verify-otp`, {
      email: credentials?.email,
      otp: credentials?.code,
    })

    if (otpVerifyResponse?.data?.success) {
      await signIn({
        email: credentials?.email,
        password: credentials?.password,
      })
    }
    return {
      message: otpVerifyResponse?.data?.message,
      success: otpVerifyResponse?.data?.success,
    }
  } catch (error) {
    console.error('Error email verification:', error)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Email verification failed. Please try again.',
    }
  }
}

export const otpResend = async (credentials) => {
  const config = useRuntimeConfig()
  const router = useRouter()
  const apiUrl = config?.public?.apiUrl

  try {
    const otpResendResponse = await axios.post(`${apiUrl}/otp-resend`, {
      email: credentials?.email,
      name: credentials?.name,
    })

    if (otpResendResponse?.data?.success) {
      router.push('/user-registration/email-verification')
    }
    return {
      message: otpResendResponse?.data?.message,
      success: otpResendResponse?.data?.success,
    }
  } catch (error) {
    console.error('Error email verification:', error)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Email verification failed. Please try again.',
    }
  }
}

export const signUpWithGoogle = async (nuxtApp) => {
  console.log('Google signup')
  const provider = new GoogleAuthProvider()
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const result = await signInWithPopup(nuxtApp.$firebaseAuth, provider)
    console.log('g resp: ', result)
    const { user } = result
    console.log(user.photoURL)
    const response = await axios.post(
      `${apiUrl}/sign-in-with-google`,
      {
        name: user.displayName,
        email: user.email,
        profilePic: user.photoURL,
      },
      {
        withCredentials: true,
      }
    )
    console.log('success: ', response.data)
    if (response?.data?.success) {
      const token = response.data.token

      const isHttp = location.protocol === 'https'
      Cookies.set('access_token', token, { expires: 7, secure: isHttp })

      const { userDetails, employeeDetails } = await getUserDetails(
        response?.data?.user._id
      )
      localStorage.setItem('user', JSON.stringify(userDetails))
      const subscription = response.data?.subscription

      const tempCandidateToken = localStorage.getItem('tempCandidateToken')
      const tempEmployeeToken = localStorage.getItem('tempEmployeeToken')
      const companyId = localStorage.getItem('companyId')

      if (userDetails.role) {
        if (userDetails.role === 'Company') {
          if (employeeDetails) {
            localStorage.setItem(
              'companyEmployee',
              JSON.stringify(employeeDetails)
            )
            localStorage.setItem('isCompanyCreated', 'true')
            if (subscription) {
              localStorage.setItem('sub', JSON.stringify(subscription))
              localStorage.setItem('couponId', subscription?.couponId)
              localStorage.setItem('priceId', subscription?.planId?.priceId)
              localStorage.setItem('sid', subscription.paymentDetails.sessionId)
              localStorage.setItem(
                'customerId',
                subscription.paymentDetails.customerId
              )
              window.location.replace('/dashboard')
            } else {
              window.location.replace('/pricing')
            }
          } else {
            window.location.replace('/choose/company/step-1')
          }
        }
      } else {
        if (tempCandidateToken) {
          const updatedUser = await updateUser(userDetails._id, 'Candidate')
          localStorage.setItem('user', JSON.stringify(updatedUser))
          window.location.replace(
            `/interview-invitation?token=${tempCandidateToken}&companyId=${companyId}`
          )
        } else if (tempEmployeeToken) {
          const updatedUser = await updateUser(userDetails._id, 'Company')
          localStorage.setItem('user', JSON.stringify(updatedUser))
          window.location.replace(
            `/accept-role?token=${tempEmployeeToken}&companyId=${companyId}`
          )
        } else {
          window.location.replace('/choose')
        }
        localStorage.removeItem('tempCandidateToken')
        localStorage.removeItem('tempEmployeeToken')
      }
    }

    return {
      message: response?.data?.message,
      success: response?.data?.success,
    }
  } catch (error) {
    console.error('Error signing up with Google:', error)
    return {
      success: false,
      message:
        error.response?.data?.message || 'Sign-up failed. Please try again.',
    }
  }
}

export const logout = async () => {
  const config = useRuntimeConfig()
  const apiUrl = config.public.apiUrl
  const router = useRouter()

  try {
    // Since cookie is set in the backend, send below request to the backend to clear it
    const response = await $fetch(`${apiUrl}/logout`, {
      method: 'POST',
      credentials: 'include', // Ensures cookies are sent
    })

    if (response) {
      // Clear frontend state
      Cookies.remove('access_token')
      localStorage.clear()

      // Redirect based on user role
      router.push('/user-registration/login')
    }
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

export const getResetPasswordLink = async (email) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.post(
      `${apiUrl}/request-password-reset`,
      {
        email: email,
      },
      {
        withCredentials: true,
      }
    )
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    }
  } catch (error) {
    console.error('Error getting reset password link:', error)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Something went wrong! Please try again.',
    }
  }
}

export const resetPassword = async (token, password) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.post(
      `${apiUrl}/reset-password/${token}`,
      {
        password: password,
      },
      {
        withCredentials: true,
      }
    )
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    }
  } catch (error) {
    console.error('Error reseting password:', error)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Something went wrong! Please try again.',
    }
  }
}
