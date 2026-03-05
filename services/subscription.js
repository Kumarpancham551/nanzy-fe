import createAxiosInstance from "~/plugins/axios";

export const updateInterviewUsage = async (companyId, interview) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/update-subscription/${companyId}`, {
      interview: interview,
    });
    console.log(res?.data);
    return {
      interviewCount: res.data?.interviewCount,
      jobCount: res.data?.jobCount,
      isNewCompany: res.data?.isNewCompany,
      message: res.data?.message,
      success: res.data?.success,
    };
  } catch (error) {
    console.log("error updating subscription: ", error.response?.data);
    return {
      interviewCount: error.response?.data.interviewCount,
      jobCount: error.response?.data.jobCount,
      isNewCompany: error.response?.data.isNewCompany,
      message: error.response?.data?.message,
      success: false,
    };
  }
};

export const updateMemberUsage = async (companyId, member) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/update-subscription/${companyId}`, {
      member: member,
    });
    console.log(res?.data);
    return {
      message: res.data?.message,
      success: res.data?.success,
    };
  } catch (error) {
    console.log("error updating subscription: ", error.response?.data?.message);
    return {
      message: error.response?.data?.message,
      success: false,
    };
  }
};

export const getBillingDashboardURL = async (customerId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const url = await axios.get(
      `${apiUrl}/customer/billingdashboard/${customerId}`
    );
    return url.data;
  } catch (error) {
    console.log(error);
  }
};
