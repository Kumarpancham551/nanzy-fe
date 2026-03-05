// services/jobs.js
import axios from "axios";

export const getJobs = async (companyId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const getJobResponse = await axios.get(`${apiUrl}/get-jobs/${companyId}`, {
      withCredentials: true,
    });
    if (getJobResponse?.data?.success) {
      return getJobResponse.data.jobs;
    }
  } catch (error) {
    console.error("Error fetching all jobs:", error);
    return [];
  }
};

export const createJob = async (newJob, companyId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const res = await axios.post(`${apiUrl}/create-job/${companyId}`, newJob, {
      withCredentials: true,
    });
    if (res?.data?.success) {
      console.log("Job created:", res.data);
      return {
        job: res?.data?.job,
        message: res?.data?.message,
        success: res?.data?.success,
      };
    }
  } catch (error) {
    console.error("Error creating new job:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Something went wrong! Please try again.",
    };
  }
};

export const updateJob = async (jobId, updatedJob) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const res = await axios.put(`${apiUrl}/update-job/${jobId}`, updatedJob, {
      withCredentials: true,
    });
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    };
  } catch (error) {
    console.error("Error updating job:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Something went wrong! Please try again.",
    };
  }
};

export const deleteJob = async (jobId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const res = await axios.delete(`${apiUrl}/delete-job/${jobId}`, {
      withCredentials: true,
    });
    return {
      message: res?.data?.message,
      success: res?.data?.success,
    };
  } catch (error) {
    console.error("Error deleting job:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Something went wrong! Please try again.",
    };
  }
};

// services/job.ts
export const createNewJob = async (jobData) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  
  try {
    const res = await $fetch(`${apiUrl}/jobs/drafts`, {
      method: 'POST',
      body: jobData,
      credentials: 'include'
    });
    
    return {
      job: res?.data,
      message: res?.message,
      success: res?.success,
    };
  } catch (error) {
    console.error("Error creating new job:", error);
    return {
      success: false,
      message: error.data?.message || "Something went wrong! Please try again.",
    };
  }
};

export const getDraftJob = async (jobId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  
  try {
    const res = await $fetch(`${apiUrl}/jobs/${jobId}/preview`, {
      credentials: 'include'
    });
    
    return {
      job: res.data,
      success: res.success,
      message: res.message,
    };
  } catch (error) {
    console.error("Error fetching draft job:", error);
    return {
      success: false,
      message: error?.data?.message || "Failed to fetch job details"
    };
  }
};

export const updateDraftJob = async (jobId, jobData) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  
  try {
    const res = await $fetch(`${apiUrl}/jobs/drafts/${jobId}`, {
      method: 'PUT',
      body: jobData,
      credentials: 'include'
    });
    
    return {
      job: res?.data,
      message: res?.message,
      success: res?.success,
    };
  } catch (error) {
    console.error("Error updating job:", error);
    return {
      success: false,
      message: error.data?.message || "Something went wrong! Please try again.",
    };
  }
};

export const publishJob = async (jobId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  
  try {
    const res = await $fetch(`${apiUrl}/jobs/drafts/${jobId}/publish`, {
      method: 'PATCH',
      credentials: 'include'
    });
    
    return {
      success: res?.success,
      message: res?.message,
    };
  } catch (error) {
    console.error("Error publishing job:", error);
    return {
      success: false,
      message: error.data?.message || "Failed to publish job",
    };
  }
};

export const inviteNewCandidates = async (jobId, emails) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const baseUrl = window.location.origin; // Get current frontend base URL
  
  try {
    const res = await $fetch(`${apiUrl}/jobs/${jobId}/invite`, {
      method: 'POST',
      credentials: 'include',
      body: {
        emails,
        baseUrl // Send frontend base URL to backend
      }
    });
    
    return {
      success: res?.success,
      message: res?.message,
      data: res?.data
    };
  } catch (error) {
    console.error("Error inviting candidates:", error);
    return {
      success: false,
      message: error.data?.message || "Failed to send invitations",
    };
  }
};