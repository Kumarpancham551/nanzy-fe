import axios from 'axios'
import { useResume } from '~/composables/useResume'

export const getCandidateResults = async (companyId, queryParams) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const candidateResultsResponse = await axios.get(
      `${apiUrl}/get-results/${companyId ?? ''}${queryParams}`,
      {
        withCredentials: true,
      }
    )
    return candidateResultsResponse?.data.results
  } catch (error) {
    console.log('Error fetching candidate results:', error)
  }
}

export const getQualifiedCandidateResults = async (companyId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  try {
    const res = await axios.get(`${apiUrl}/get-results/${companyId ?? ''}`, {
      withCredentials: true,
    })
    const results = res?.data.results
    const qualifiedCandidates = results.filter(
      (candidate) => candidate.isQualified
    )

    return qualifiedCandidates
  } catch (error) {
    console.log('error getting candidate results: ', error)
  }
}

export const getCandidateResultForCompany = async (userId, JobId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  const { resumeData } = useResume()
  // `${apiUrl}/resumes/resume-by-id?userId=${userId}&jobId=${JobId}`
  // resume-by-id?userId=67ba0206973101db8794efe4&jobId=6862acac077a0e6ab0a68c10
  try {
    const res = await axios.get(
      `${apiUrl}/resumes/resume-by-id?userId=${userId}&jobId=${JobId}`,
      {
        withCredentials: true,
      }
    )
    if (res?.data?.success) {
      resumeData.value = res?.data?.resume?.extractedData
    } else {
      navigateTo('/dashboard')
    }
    return {
      result: res?.data?.result,
      success: res?.data?.success,
      resume: res?.data?.resume,
    }
  } catch (error) {
    console.log('error getting candidate results: ', error)
    navigateTo('/dashboard')

    return {
      success: false,
      message: error.response?.data?.message || 'Something went wrong.',
    }
  }
}
