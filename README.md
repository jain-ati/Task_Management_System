# 📝 Task Management System (MERN Stack)

This is a full-stack **Task Management System** built using the **MERN stack** (MongoDB, Express, React, Node.js).

It allows users to create, update, delete, and manage tasks with authentication, priority levels, and status tracking.

---

## 🚀 Features
- User Authentication (Login / Signup)
- Task Creation, Editing, Deletion
- Task Listing with Pagination and Filters
- Task Status Update (Pending / Completed)
- Priority Management (High / Medium / Low)
- Color-coded UI for Priorities
- Protected Routes (only logged-in users can access)
- MongoDB + Express REST API

---

## 🧑‍💻 Tech Stack
- **Frontend:** React.js, Axios, Bootstrap / Tailwind (as applicable)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)

---

## ⚙️ Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev

### Frontend
```bash
cd frontend
npm install
npm start

Make sure you have a .env file in the backend with:
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
PORT=5000

🧪 Demo Login (for testing)

Use the following demo account to log in and explore:
Email: demo@example.com
Password: Demo@1234

You can also sign up with your own email and create new tasks.

🧮 Sample Tasks

The demo account already contains 6 sample tasks:

1. Design UI — High Priority — Pending
2. Build API — High Priority — Completed
3. Connect MongoDB — Medium Priority — Pending
4. Add Pagination — Medium Priority — Pending
5. Edit/Delete Feature — Low Priority — Pending
6. Final Testing — High Priority — Pending

🧠 Author

Anshika Jain 