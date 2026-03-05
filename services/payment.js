import createAxiosInstance from "~/plugins/axios";

export const applyCouponCode = async (code) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/apply-coupon`, {
      couponCode: code,
    });
    return {
      subscription: res?.data?.subscription,
      message: res?.data?.message,
      success: res?.data?.success,
    };
  } catch (error) {
    console.log("error applying Coupon: ", error);
    return {
      subscription: null,
      success: false,
      message:
        error.response?.data?.message ||
        "Failed to apply Coupon. Please try again.",
    };
  }
};

export const getPlanDetails = async () => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.get(`${apiUrl}/fetch/plans`);
    return res?.data?.plans;
  } catch (error) {
    console.log("error getting plan details", error);
  }
};

export const createCheckOutSession = async (priceId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/create-payment-checkout`, {
      priceId: priceId,
    });
    return {
      url: res?.data,
      success: true,
    };
  } catch (error) {
    console.log("error creating session: ", error.response?.data?.message);
    return {
      message: error.response?.data?.message,
      success: false,
    };
  }
};

export const getSubscriptionDetails = async (
  priceId,
  couponId,
  companyId,
  sessionId
) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/subscription/status`, {
      priceId: priceId,
      couponId: couponId,
      companyId: companyId,
      sessionId: sessionId,
    });
    localStorage.setItem("sub", JSON.stringify(res?.data?.subscription));
    return {
      paymentDetails: res?.data?.paymentDetails,
      interviewUsage: res?.data?.interviewUsage,
      memberUsage: res?.data?.memberUsage,
      expiry_date: res?.data?.expiry_date,
      message: res?.data?.message,
      planName: res?.data?.planId?.planName,
      amount: res?.data?.amount,
      interviewLimit: res?.data?.planId?.interviewLimit,
      memberLimit: res?.data?.planId?.memberLimit,
      couponCode: res?.data?.couponId?.couponCode,
      purchase_method: res?.data?.purchase_method,
    };
  } catch (error) {
    console.log("error getting subscription: ", error.response?.data?.message);
    return {
      message: error.response?.data?.message,
    };
  }
};

export const sendSubscriptionMail = async (
  username,
  amount,
  planName,
  expiryDate,
  email
) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    await axios.post(`${apiUrl}/send-subscription-confirmation-mail`, {
      username: username,
      amount: amount,
      plan_name: planName,
      expiry_date: expiryDate,
      receiver_email: email,
    });
  } catch (error) {
    console.log("error creating session: ", error.response?.data?.message);
  }
};

export const getUpdatedSubscription = async (customerId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const res = await axios.post(`${apiUrl}/subscription/getlateststatus`, {
      customerId: customerId,
    });
    localStorage.setItem("sub", JSON.stringify(res?.data?.subscription));
    return {
      paymentDetails: res?.data?.subscription.paymentDetails,
      interviewUsage: res?.data?.subscription.interviewUsage,
      memberUsage: res?.data?.subscription.memberUsage,
      expiry_date: res?.data?.subscription.expiry_date,
      message: res?.data?.message,
      planName: res?.data?.subscription.planName,
      amount: res?.data?.subscription.amount,
    };
  } catch (error) {
    console.log("error fetching subscription: ", error.response?.data?.message);
    return {
      message: error.response?.data?.message,
    };
  }
};
