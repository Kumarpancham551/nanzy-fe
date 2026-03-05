import axios from "axios";

export const getCandidateInterview = async (candidateId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const candidateInterviewResponse = await axios.get(
      `${apiUrl}/get-candidate-interviews/${candidateId ?? ""}`,
      {
        withCredentials: true,
      }
    );
    return candidateInterviewResponse?.data?.interviews;
  } catch (error) {
    console.log("Error fetching candidate interview:", error);
    return [];
  }
};

export const getInterviewDetails = async (jobId, candidateId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const interviewDetailsResponse = await axios.get(
      `${apiUrl}/get-interview/${jobId ?? ""}/${candidateId ?? ""}`,
      {
        withCredentials: true,
      }
    );
    return interviewDetailsResponse?.data?.interview;
  } catch (error) {
    console.log("Error fetching interview details:", error);
    return {};
  }
};

export const updateInterviewStatus = async (interviewId, isActive) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    await axios.post(
      `${apiUrl}/update-interview-state`,
      {
        interviewId: interviewId,
        isActive: isActive,
      },
      { withCredentials: true }
    );
  } catch (error) {
    console.log("Error updating interview state:", error);
  }
};

export const sendInterviewAttendedEmail = async (
  candidateEmail,
  companyName
) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    await axios.post(
      `${apiUrl}/interview-attended-email`,
      {
        candidateEmail: candidateEmail,
        companyName: companyName,
      },
      { withCredentials: true }
    );
  } catch (error) {
    console.log("Error sending email:", error);
  }
};

export const checkFreeInterviewListing = async (companyId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  try {
    const { data } = await axios.post(`${apiUrl}/check-free-interview-listing`, {
      companyId: companyId
    }, {
      withCredentials: true,
    });
    return data;
  } catch (error) {
    console.error("Error checking free interview listing:", error);
    return false;
  }
};
