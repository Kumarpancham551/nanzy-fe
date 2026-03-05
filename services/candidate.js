import axios from 'axios'
import Cookies from 'js-cookie'

export const getCompanyCandidatesCount = async (companyId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.get(
      `${apiUrl}/get-candidates-count/${companyId ?? ''}`,
      {
        withCredentials: true,
      }
    )
    return res?.data
  } catch (error) {
    console.log('error fetching company candidates count: ', error)
  }
}

export const inviteCandidate = async (jobDetails) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.post(
      `${apiUrl}/invite-candidates`,
      jobDetails ?? {},
      {
        withCredentials: true,
      }
    )
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    }
  } catch (error) {
    console.log('error inviting candidate: ', error.message)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Something went wrong! Please try again.',
    }
  }
}

export const getRecentCandidateResults = async (companyId, queryParams) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.get(
      `${apiUrl}/get-results/${companyId ?? ''}${queryParams}`,
      {
        withCredentials: true,
      }
    )
    return res?.data.results
  } catch (error) {
    console.log('error getting candidate results: ', error)
  }
}

export const getLiveHireCount = async (companyId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const token = Cookies.get('access_token')
  try {
    const res = axios.get(
      `${apiUrl}/get-live-hire/${companyId ?? ''}`
    )
    return res?.data
  } catch (error) {
    console.log('error getting live hire count: ', error)
  }
}

export const getCandidateInterviews = async (candidateId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.get(
      `${apiUrl}/get-candidate-interviews/${candidateId ?? ''}`,
      {
        withCredentials: true,
      }
    )
    return res?.data.interviews
  } catch (error) {
    console.log('error fetching interviews: ', error)
  }
}

export const qualifyCandidate = async (jobId, candidateId, isQualified) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    // console.log("yeh null kyu hai? ", jobId, candidateId);
    const res = await axios.post(
      `${apiUrl}/qualify-candidate/${jobId ?? ''}/${candidateId ?? ''}`,
      {
        isQualified: isQualified,
      },
      {
        withCredentials: true,
      }
    )
    console.log(res?.data)
    return res?.data
  } catch (error) {
    console.log('error qualifying candidate: ', error)
  }
}

export const notifyCandidate = async (
  candidateEmail,
  content,
  jobTitle,
  companyName,
  isQualified
) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.post(
      `${apiUrl}/notify-candidate`,
      {
        candidateEmail: candidateEmail,
        content: content,
        jobTitle: jobTitle,
        companyName: companyName,
        isQualified: isQualified,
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
    console.log('error qualifying candidate: ', error)
  }
}
