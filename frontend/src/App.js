import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleFeedbackAdded = () => setRefresh(!refresh);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Feedback Collection System</h1>
      <FeedbackForm onFeedbackAdded={handleFeedbackAdded} />
      <FeedbackList refresh={refresh} />
    </div>
  );
}

export default App;
