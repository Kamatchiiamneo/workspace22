// import axios from "axios";

// const API_URL = "https://8080-bfcecebcc331268403facfadone.premiumproject.examly.io/";

// const getQuizzes = async () => {
//   const res = await axios.get(API_URL);
//   console.log(res);
//   return res.data;
// };

// const addQuiz = async (quiz) => {
//   const res = await axios.post(API_URL, quiz);
//   console.log(res);
//   return res.data;
// };
// export {addQuiz,getQuizzes};
import axios from 'axios';

// Set the base URL to your Express backend
const API_URL = 'https://8080-bfcecebcc331268403facfadone.premiumproject.examly.io/api';

// Get all quizzes
export const getQuizzes = async () => {
  const response = await axios.get(`${API_URL}/quizzes`);
  return response.data;
};

// Add a new quiz
export const addQuiz = async (quiz) => {
  const response = await axios.post(`${API_URL}/quizzes`, quiz);
  return response.data;
};
