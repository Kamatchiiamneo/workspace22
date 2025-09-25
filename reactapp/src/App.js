import React, { useEffect, useState } from "react";
import { getQuizzes } from "./services/api";
import QuizForm from "./components/QuizForm";
import QuizList from "./components/QuizList";

function App() {
  const [quizzes, setQuizzes] = useState([]);

  const loadQuizzes = async () => {
    try {
      const data = await getQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error("Error fetching quizzes:", error.message);
      setQuizzes([]); // fallback to empty list
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Online Learning Quiz Game</h2>
      <QuizForm onAdd={loadQuizzes} />
      <QuizList quizzes={quizzes} />
    </div>
  );
}

export default App;
