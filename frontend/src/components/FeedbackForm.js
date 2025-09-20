import React, { useState } from "react";
import { submitFeedback } from "../api";

export default function FeedbackForm({ onFeedbackAdded }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitFeedback(formData);
    onFeedbackAdded();
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        className="block w-full p-2 mb-2 border"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        className="block w-full p-2 mb-2 border"
        required
      />
      <textarea
        name="message"
        placeholder="Your Feedback"
        value={formData.message}
        onChange={handleChange}
        className="block w-full p-2 mb-2 border"
        required
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Submit
      </button>
    </form>
  );
}
