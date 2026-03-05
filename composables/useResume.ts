import { useState } from '#imports'
import { getResumeData } from '~/services/jobService'

interface ExperienceItem {
  jobTitle?: string
  company?: string
  location?: string
  duration?: string
  summary?: string
  isCurrent?: boolean
}

interface EducationItem {
  degree?: string
  institution?: string
  score?: string
  location?: string
  duration?: string
  isCurrent?: boolean
}

interface ProjectItem {
  title?: string
  description?: string
}

interface AwardItem {
  title?: string
  description?: string
  date?: string
  type?: 'award' | 'certification'
}

interface ResumeData {
  skills?: string[]
  experience?: ExperienceItem[]
  education?: EducationItem[]
  projects?: ProjectItem[]
  awards?: AwardItem[]
  interests?: string[]
}

export const useResume = () => {
  const resumeData = useState<ResumeData | null>('resume-data', () => null)
  const isLoading = useState<boolean>('resume-loading', () => false)
  const error = useState<Error | null>('resume-error', () => null)
  const { isCandidate } = useAuth()

  // null: not checked, false: checked but no resume, true: resume exists
  const isResumeUploaded = useState<boolean | null>(
    'resume-uploaded-status',
    () => null
  )

  const skillColorClasses = ['skill1', 'skill2', 'skill3', 'skill4', 'skill5']

  const fetchResume = async (force: boolean | any) => {
    // only for candidates
    if (!isCandidate.value) return

    if ((isResumeUploaded.value !== null && !force) || isLoading.value) return

    try {
      isLoading.value = true
      error.value = null

      const response = await getResumeData(force.candidateResumeId)
      console.log('Response', response)

      if (response?.data) {
        resumeData.value = response.data?.extractedData as ResumeData
        isResumeUploaded.value = true
      } else {
        isResumeUploaded.value = false
      }
    } catch (err) {
      error.value = err as Error
      isResumeUploaded.value = null
      console.error('Failed to fetch resume:', err)
    } finally {
      isLoading.value = false
    }
  }

  const getSkillTagClass = (index: number) => {
    return skillColorClasses[index % skillColorClasses.length]
  }

  const getInitial = (text?: string) => {
    return text ? text.charAt(0).toUpperCase() : ''
  }

  return {
    resumeData,
    isLoading,
    error,
    isResumeUploaded,
    fetchResume,
    getSkillTagClass,
    getInitial,
  }
}
