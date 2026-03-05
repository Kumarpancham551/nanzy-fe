import createAxiosInstance from "~/plugins/axios";

export const toggleUserActivation = async (userId, isActive) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/activate-user/${userId}`, {
      isActive: isActive,
    });
  } catch (error) {
    console.log("error activating user: ", error);
  }
};

export const addNewDepartment = async (dept) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/add-department`, {
      name: dept,
    });
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    };
  } catch (error) {
    console.log("error activating user: ", error);
  }
};

export const addNewAdmin = async (credentials) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/add-new-admin`, credentials, {
      withCredentials: true,
    });
    return res?.data.success;
  } catch (error) {
    console.error("Error adding new admin:", error);
  }
};

export const addNewCoupon = async (couponData) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/create-coupon`, couponData, {
      withCredentials: true,
    });
    return res?.data;
  } catch (error) {
    console.error("Error adding new coupon:", error);
  }
};

/**
 * Deletes a coupon by its id.
 *
 * @param {string} couponId - id of the coupon to be deleted
 * @returns {Promise<Object>} - response from the api
 */
export const deleteCoupon = async (couponId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.delete(`${apiUrl}/delete/coupon/${couponId}`, {
      withCredentials: true,
    });
    return res?.data;
  } catch (error) {
    console.error("Error deleting coupon:", error);
  }
}

export const getDefaultDepartments = async () => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.get(`${apiUrl}/get-default-departments`);
    return res?.data?.departmentList;
  } catch (error) {
    console.error("Error getting default departments:", error);
  }
};

export const getCoupons = async () => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.get(`${apiUrl}/get-all-coupons`);
    return res?.data?.couponList;
  } catch (error) {
    console.error("Error getting coupons:", error);
  }
};

export const toggleCouponActivation = async (couponId, isActive) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    await axios.post(`${apiUrl}/update-coupon-status/${couponId}`, {
      isActive: isActive,
    });
  } catch (error) {
    console.error("Error toggligling coupon:", error);
  }
};

export const getAllSuperAdmins = async () => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.get(`${apiUrl}/get-all-superadmins`);
    return res?.data?.superadminsList;
  } catch (error) {
    console.error("Error getting super admins:", error);
  }
};

export const updatePlan = async (
  planId,
  price,
  interviewLimit,
  memberLimit,
  features
) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    await axios.post(`${apiUrl}/update-plan/${planId}`, {
      price,
      interviewLimit,
      memberLimit,
      features,
    });
  } catch (error) {
    console.error("Error getting super admins:", error);
  }
};
