export interface GetPublicJobsParams {
  jobTitle?: string // titleId
  workType?: string[]
  workSchedule?: string[]
  location?: string
  timeRange?: string // Last month or last 3 months
  page?: number
  limit?: number
}

export const getPublicJobs = async (params?: GetPublicJobsParams) => {
  const config = useRuntimeConfig()

  try {
    return await $fetch(`${config.public.apiUrl}/jobs/public`, {
      method: 'GET',
      query: {
        title: params?.jobTitle,
        workType: params?.workType,
        workSchedule: params?.workSchedule,
        location: params?.location,
        timeRange: params?.timeRange,
        page: params?.page,
        limit: params?.limit || 10,
      },
      headers: {
        'Content-Type': 'application/json',
      },
      // Optional: Add retry logic for better UX
      retry: 2,
      retryDelay: 1000,
    })
  } catch (error) {
    console.error('Error fetching public jobs:', error)
    throw error // Let the calling component handle the error
  }
}

export const getJobDetails = async (jobId: string) => {
  const config = useRuntimeConfig()
  try {
    return await $fetch(
      `${config.public.apiUrl}/jobs/public/${jobId}/preview`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        retry: 2,
        retryDelay: 1000,
      }
    )
  } catch (error) {
    console.error('Error fetching job details:', error)
    throw error
  }
}

// move it to different file later services/resumeService.ts
export const uploadResume = async (formData: FormData) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  try {
    const res = await $fetch(`${apiUrl}/resumes/upload`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    })

    return {
      data: res?.data,
      message: res?.message,
      success: res?.success,
    }
  } catch (error) {
    console.error('Error uploading resume:', error)
    return {
      success: false,
      message:
        error.data?.message || 'Failed to upload resume. Please try again.',
    }
  }
}

export const getResumeData = async (candidateResumeId: string) => {
  const config = useRuntimeConfig()

  try {
    const res = await $fetch(
      `${config.public.apiUrl}/resumes?userId=${candidateResumeId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        retry: 2,
        retryDelay: 1000,
        credentials: 'include',
      }
    )

    return res
  } catch (error) {
    console.error('Error fetching resume data:', error)
    throw error
  }
}

// generate session token for interview
export const generateSessionToken = async (jobId: string) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  try {
    const res = await $fetch(`${apiUrl}/interview/session`, {
      method: 'POST',
      body: { jobId },
      credentials: 'include',
    })

    console.log('token response', res)

    const { interview, session, company, role } = res

    return {
      interview,
      session,
      role,
      company,
      success: true,
    }
  } catch (error) {
    console.error('Error generating session token:', error)
    return {
      success: false,
      message: error.data?.message || 'Failed to start interview session',
    }
  }
}

export const endInterviewSession = async (sessionId: string) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  try {
    await $fetch(`${apiUrl}/interview/session/${sessionId}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    return { success: true }
  } catch (error) {
    console.error('Error ending session:', error)
    return {
      success: false,
      message: error.data?.message || 'Failed to end interview session',
    }
  }
}

export const evaluateInterviewSession = async (
  interviewId: string,
  conversation: { role: string; text: string }[]
) => {
  const config = useRuntimeConfig()
  const apiUrl = config.public.apiUrl

  try {
    const response = await $fetch(`${apiUrl}/interview/evaluate`, {
      method: 'POST',
      credentials: 'include',
      body: {
        interviewId,
        conversation,
      },
    })

    return {
      success: true,
      data: response,
    }
  } catch (error: any) {
    console.error('Error evaluating interview:', error)
    return {
      success: false,
      message: error?.data?.message || 'Failed to evaluate interview',
    }
  }
}
