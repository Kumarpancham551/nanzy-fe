import createAxiosInstance from "~/plugins/axios";
import OpenAI from "openai";

import audioBufferToWav from "audiobuffer-to-wav";

async function convertToWav(audioBlob) {
  const audioContext = new AudioContext();
  const arrayBuffer = await audioBlob.arrayBuffer();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

  const wav = audioBufferToWav(audioBuffer);
  return new Blob([wav], { type: "audio/wav" });
}





export const greetCandidate = async (jobId, candidateId) => {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });

  try {
    const res = await axios.post(`${apiUrl}/greet-candidate`, {
      jobId: jobId,
      candidateId: candidateId,
    });
    console.log("greeting: ", res?.data?.nextQuestion);
    return res?.data;
  } catch (error) {
    console.log("error greeting candidate: ", error.message);
  }
};

export async function generateInterviewQuestion(jobId, candidateId, answer) {
  const config = useRuntimeConfig();
  const apiUrl = config?.public?.apiUrl;
  const axios = createAxiosInstance({ $config: config });

  try {
    const res = await axios.post(`${apiUrl}/generate-interview-question`, {
      jobId: jobId,
      candidateId: candidateId,
      answer: answer,
    });
    console.log("nextQuestion: ", res?.data?.nextQuestion);
    return res?.data;
  } catch (error) {
    console.log("error greeting candidate: ", error.message);
  }
}

export async function sendAudioToWhisper(audioBlob) {
  const config = useRuntimeConfig(); // Get your OpenAI API key
  const openaiApiKey = config?.public?.openaiApiKey;

  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  // Convert to WAV for Safari if necessary
  const finalBlob = isSafari ? await convertToWav(audioBlob) : audioBlob;

  const formData = new FormData();
  formData.append("file", finalBlob, "recorded_audio.wav"); // Ensure Whisper-friendly format
  formData.append("model", "whisper-1");

  try {
    const response = await fetch(
      "https://api.openai.com/v1/audio/transcriptions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error:", error);
  }
}

export async function convertTextToSpeech(nextQuestion) {
  const config = useRuntimeConfig();
  const openaiApiKey = config?.public?.openaiApiKey;
  try {
    const openai = new OpenAI({
      apiKey: openaiApiKey,
      dangerouslyAllowBrowser: true,
    });
    const response = openai.audio.speech.create({
      model: "tts-1",
      voice: "shimmer",
      input: nextQuestion,
    });

    const readableStream = (await response).body;
    const reader = readableStream.getReader();
    const chunks = [];
    let done = false;

    while (!done) {
      const { value, done: doneReading } = await reader.read();
      if (value) {
        chunks.push(value);
      }
      done = doneReading;
    }

    const audioArray = new Uint8Array(
      chunks.reduce((acc, chunk) => acc.concat(Array.from(chunk)), [])
    );
    return audioArray;
  } catch (error) {
    console.error("Error converting text to speech:", error);
  }
}
