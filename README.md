# URL Shortener App (MERN Stack)

This project is a simple web app that lets users shorten long URLs and redirect visitors from the short URL to the original one.

---

## Features

- Enter a long URL and get a short URL.
- Redirect short URLs to the original URLs.
- (Optional) Admin page to view all shortened URLs and visit counts.

---

## Technologies Used

- React.js (Frontend)
- Node.js & Express.js (Backend)
- MongoDB with Mongoose (Database)

---

## Project Structure

url-shortener/
│
├── backend/     (all your backend code here)
├── frontend/    (all your React frontend code here)
├── README.md    (the README file with the content I gave you)

## backend
1. Open a terminal and go to the `backend` folder:
   ```bash
   cd backend
2. Install backend dependencies:
   bash
   npm install
3.Create a file named .env in the backend folder and add:

  MONGO_URI=your_mongodb_connection_string
  PORT=5000
4.Start the backend server:
  bash
  npm start
5.Backend will run at: http://localhost:5000

## frontend
1.Open a new terminal window and go to the frontend folder:
  bash
  cd frontend
2.Install frontend dependencies:
  bash
  npm install
3.Create a file named .env in the frontend folder and add:
  bash
  REACT_APP_API_URL=http://localhost:5000/api
4.Start the React app:
  bash
  npm start
5.Frontend will run at: http://localhost:3000

## How to Use
Open http://localhost:3000 in your browser.

Paste or type the long URL you want to shorten.

Click Shorten.

Copy the short URL generated.

Open the short URL in a new tab to verify it redirects to the original URL.
