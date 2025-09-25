import React, { useState } from "react";
import { addQuiz } from "../services/api";

export default function QuizForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Fill all fields");
    await addQuiz({ title, description });
    setTitle("");
    setDescription("");
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Add New Quiz</h3>
      <input
        type="text"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br/>
      <input
        type="text"
        placeholder="Quiz Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      /><br/>
      <button type="submit">Add Quiz</button>
    </form>
  );
}
