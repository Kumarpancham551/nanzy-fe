import createAxiosInstance from '~/plugins/axios'
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'

export const formatDate = (dateStr) => {
  const date = new Date(dateStr)

  const day = date.getUTCDate()
  const month = date.toLocaleString('en-US', { month: 'short' })

  function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th'
    switch (day % 10) {
      case 1:
        return 'st'
      case 2:
        return 'nd'
      case 3:
        return 'rd'
      default:
        return 'th'
    }
  }
  const dayWithSuffix = day + getOrdinalSuffix(day)
  const formattedDate = `${dayWithSuffix} ${month}`
  return formattedDate
}

export const updateUser = async (userId, role) => {
  // Create the axios instance using the runtime config
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })
  try {
    const res = await axios.post(`${apiUrl}/update/user/${userId ?? ''}`, {
      role: role,
    })
    return res?.data.updateUser
  } catch (error) {
    console.log('error updating user: ', error)
  }
}

export const isAuthorizedUser = async (userId, page) => {
  const router = useRouter()
  // Create the axios instance using the runtime config
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })

  console.log('userId: ', userId, 'page: ', page)
  try {
    const res = await axios.get(`${apiUrl}/get-user-details/${userId ?? ''}`, {
      withCredentials: true,
    })

    const userDetails = res?.data?.userDetails
    let userRole = userDetails?.employee?.role
    const userType = userDetails?.user?.role
    if (userType === 'Candidate') {
      userRole = 'Candidate'
    }

    const isAuthorized = checkAuthorization(userRole, page)

    if (!isAuthorized) {
      redirectToDashboard(userRole, router)
    }

    return { isAuthorized, role: userRole }
  } catch (error) {
    console.log('error getting user details: ', error)
    return { isAuthorized: false, role: null }
  }
}

export const getUserDetails = async (userId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })
  const token = Cookies.get('access_token')
  try {
    const res = await axios.get(`${apiUrl}/get-user-details/${userId ?? ''}`)
    const userDetails = res?.data?.userDetails?.user ?? null
    const employeeDetails = res?.data?.userDetails?.employee ?? null
    return { userDetails, employeeDetails }
  } catch (error) {
    console.log('Error geting user details: ', error)
  }
}

export const getCompanyDetails = async (companyId) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })
  try {
    const res = await axios.get(
      `${apiUrl}/get-company-details/${companyId ?? ''}`
    )
    const companyName = res?.data?.company?.name
    return companyName
  } catch (error) {
    console.log('Error geting user details: ', error)
  }
}

export const getUsers = async (user, options = {}) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })

  // Default params, TODO: additionalFilters include search, sort, etc
  const { page = 1, limit = 10 } = options

  try {
    // Add pagination parameters to the URL
    const url = `${apiUrl}/fetch/user/${user}?page=${page}&limit=${limit}`

    const res = await axios.get(url)

    return {
      users: res?.data?.users || [],
      pagination: res?.data?.pagination || {
        total: res?.data?.total || 0,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil((res?.data?.total || 0) / limit),
      },
      success: res?.data?.success,
    }
  } catch (error) {
    console.log('Error getting users: ', error)
    return {
      users: [],
      pagination: {
        total: 0,
        page,
        limit,
        pages: 0,
      },
      success: false,
      error: error.message,
    }
  }
}

const checkAuthorization = (role, page) => {
  const rolePageMap = {
    owner: [
      '/dashboard',
      '/dashboard/results',
      '/dashboard/qualified',
      '/dashboard/job-listing',
      '/dashboard/team-management',
      '/dashboard/qualified-candidate',
    ],
    admin: [
      '/dashboard',
      '/dashboard/results',
      '/dashboard/qualified',
      '/dashboard/qualified-candidate',
    ],
    maintainer: [
      '/dashboard',
      '/dashboard/results',
      '/dashboard/job-listing',
      '/dashboard/qualified-candidate',
    ],
    Candidate: [
      '/candidate',
      '/candidate/candidateview',
      '/chat',
      '/chat/messages',
      '/chat/callend',
    ],
  }

  return rolePageMap[role]?.includes(page) ?? false
}

const redirectToDashboard = (role, router) => {
  const roleDashboardMap = {
    owner: '/dashboard',
    admin: '/dashboard',
    maintainer: '/dashboard',
    Candidate: '/candidate',
  }

  const redirectPath = roleDashboardMap[role] || '/'

  router.push(redirectPath)
}

export const sendEnquiry = async (name, email, option, comment) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl
  const axios = createAxiosInstance({ $config: config })
  try {
    const res = await axios.post(`${apiUrl}/enquiry`, {
      name: name,
      email: email,
      option: option,
      comment: comment,
    })
    return res?.data
  } catch (error) {
    console.log('error sending enquiry: ', error)
  }
}
