// services/qna.js
import createAxiosInstance from "~/plugins/axios";

export const greetCandidate = async (jobId, candidateId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const greetCandidateResponse = await axios.post(
      `${apiUrl}/greet-candidate`,
      {
        jobId: jobId,
        candidateId: candidateId
      },
      { withCredentials: true }
    );
    return greetCandidateResponse?.data;
  } catch (error) {
    console.error("Error while greeting candidate:", error);
    return {};
  }
};

export const generateQuestions = async (jobId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const generateQuestionsResponse = await axios.post(
      `${apiUrl}/generate-questions/${jobId}`,
      {},
      { withCredentials: true }
    );
    if (generateQuestionsResponse?.data?.success) {
      console.log("Questions generated:", generateQuestionsResponse.data);
      return generateQuestionsResponse.data?.questions;
    }
  } catch (error) {
    console.error("Error generating questions:", error);
    return [];
  }
};

export const updateQuestions = async (jobId, questions) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const updatedQuestionsResponse = await axios.post(
      `${apiUrl}/update-questions/${jobId}`,
      { questions: questions ?? [] },
      {
        withCredentials: true,
      }
    );
    if (updatedQuestionsResponse?.data?.success) {
      console.log("Questions updated:", updatedQuestionsResponse.data);
      return updatedQuestionsResponse.data?.questions;
    }
  } catch (error) {
    console.error("Error updating questions:", error);
    return [];
  }
};

export const submitInterviewAnswers = async (jobId, candidateId, answers) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const submitAnswersResponse = await axios.post(
      `${apiUrl}/save-answers/${jobId}`,
      { candidateId: candidateId, answers: answers ?? [] },
      {
        withCredentials: true,
      }
    );
    if (submitAnswersResponse?.data?.success) {
      console.log("Answers submitted:", submitAnswersResponse.data);
      return submitAnswersResponse.data?.answers;
    }
  } catch (error) {
    console.error("Error submitting answers:", error);
    return [];
  }
};

export const generateEvaluation = async (
  jobId,
  candidateId,
  conversationChat
) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const generateEvaluationResponse = await axios.post(
      `${apiUrl}/generate-evaluation`,
      { jobId, candidateId, conversationChat },
      {
        withCredentials: true,
      }
    );
    console.log("evaluated!");
    return generateEvaluationResponse.data;
  } catch (error) {
    console.error("Error submitting answers:", error);
    return {};
  }
};

export const generateInterviewQuestion = async (jobId, candidateId, answer) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });
  try {
    const generateInterviewQuestionResponse = await axios.post(
      `${apiUrl}/generate-interview-question`,
      { jobId, candidateId, answer },
      { withCredentials: true }
    );
    return generateInterviewQuestionResponse?.data;
  } catch (error) {
    console.error("Error while greeting candidate:", error);
    return {};
  }
};
