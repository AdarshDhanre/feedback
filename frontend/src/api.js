import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const submitFeedback = (feedback) => API.post("/feedback", feedback);
export const getFeedbacks = () => API.get("/feedback");
