// services/company.js
import axios from 'axios'

export const addInfo = async (companyInfo) => {
  const config = useRuntimeConfig()
  const apiUrl = config?.public?.apiUrl

  try {
    const res = await axios.post(`${apiUrl}/create-company`, companyInfo, {
      withCredentials: true,
    })

    if (res?.data?.success) {
      return {
        company: res?.data?.company,
        message: res?.data?.message,
        success: res?.data?.success,
        response: res?.data,
      }
    } else {
      console.error('Unexpected response format:', response)
    }
  } catch (error) {
    console.error('Error creating new company:', error)
    return {
      success: false,
      message:
        error.response?.data?.message ||
        'Something went wrong! Please try again.',
    }
  }
}
