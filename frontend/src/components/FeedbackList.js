import React, { useEffect, useState } from "react";
import { getFeedbacks } from "../api";

export default function FeedbackList({ refresh }) {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await getFeedbacks();
      setFeedbacks(data);
    };
    fetchData();
  }, [refresh]);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-2">Feedbacks</h2>
      {feedbacks.map((fb) => (
        <div key={fb._id} className="p-2 border rounded mb-2">
          <p><strong>{fb.name}</strong> ({fb.email})</p>
          <p>{fb.message}</p>
          <small>{new Date(fb.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
