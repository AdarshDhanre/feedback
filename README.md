# Feedback Collection System

## 🚀 Setup Instructions

### Backend
1. Open terminal and go to backend folder
   ```bash
   cd backend
   npm init -y
   npm install express mongoose cors body-parser
   node server.js
   ```

### Frontend
1. Open terminal and go to frontend folder
   ```bash
   cd frontend
   npx create-react-app .
   npm install axios
   npm start
   ```

### MongoDB
- Make sure MongoDB is running locally (use MongoDB Compass to view data).
- Database: `feedbackDB`

System will be available at:  
- Frontend: `http://localhost:3000`  
- Backend API: `http://localhost:5000/api/feedback`
