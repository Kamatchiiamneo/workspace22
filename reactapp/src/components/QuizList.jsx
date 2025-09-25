import React from "react";

export default function QuizList({ quizzes }) {
  return (
    <div>
      <h3>Available Quizzes</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {quizzes.map((q) => (
            <tr key={q.id}>
              <td>{q.title}</td>
              <td>{q.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
