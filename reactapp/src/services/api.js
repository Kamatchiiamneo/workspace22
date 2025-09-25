import axios from "axios";

const API_URL = "https://8080-fddecedccde329052728bccfaccecftwo.premiumproject.examly.io/api/quizzes";

const getQuizzes = async () => {
  const res = await axios.get(API_URL);
  console.log(res);
  return res.data;
};

const addQuiz = async (quiz) => {
  const res = await axios.post(API_URL, quiz);
  console.log(res);
  return res.data;
};
export {addQuiz,getQuizzes};
