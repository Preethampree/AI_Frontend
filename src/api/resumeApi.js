import api from './axios';

export const generateResume = async (resumeData) => {
  try {
    const response = await api.post('/generate/resume', resumeData, {
      responseType: 'blob', // Important for PDF download
    });
    return response;
  } catch (error) {
    console.error('Error generating resume:', error);
    throw error;
  }
};

export const generateCoverLetter = async (coverLetterData) => {
  try {
    const response = await api.post('/generate/cover-letter', coverLetterData, {
      responseType: 'blob', // Important for PDF download
    });
    return response;
  } catch (error) {
    console.error('Error generating cover letter:', error);
    throw error;
  }
};

export const sendChatMessage = async (messageData) => {
  try {
    const response = await api.post('/chatbot', messageData);
    return response.data;
  } catch (error) {
    console.error('Error sending chat message:', error);
    throw error;
  }
};
