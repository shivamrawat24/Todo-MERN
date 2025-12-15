📌 MERN To-Do List Application

A full-stack To-Do List application built using the MERN stack (MongoDB, Express.js, React, and Node.js). This project demonstrates CRUD operations and full-stack integration between a React frontend and a Node.js/Express backend with MongoDB as the database.

The frontend is developed using React, providing a responsive and interactive user interface. The backend is built with Node.js and Express.js, handling API requests and server-side logic. MongoDB is used to store and manage task data efficiently.

🚀 Features

Add, update, delete, and view tasks

RESTful API integration

React-based dynamic UI

MongoDB for persistent data storage

Express & Node.js for backend services

🛠️ Tech Stack

Frontend: React

Backend: Node.js, Express.js

Database: MongoDB

This project is ideal for understanding full-stack development using the MERN stack and showcases how frontend and backend components work together in a real-world application.



Here’s a **well-formatted, professional README deployment section** with Markdown styling, ready to paste 👌

---


## 🚀 Deployment

This project is deployed using **GitHub Pages** for the frontend and **Render** (or Railway) for the backend, with **MongoDB Atlas** as the database.

---

### 🖥️ Frontend Deployment (GitHub Pages)

1. Navigate to the frontend folder:

```bash
cd client
```

2. Install GitHub Pages:

```bash
npm install gh-pages --save-dev
```

3. Update `package.json`:

```json
"homepage": "https://<your-username>.github.io/<repository-name>"
```

4. Add deployment scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

5. Deploy the frontend:

```bash
npm run deploy
```

🔗 **Live URL:**

```
https://<your-username>.github.io/<repository-name>
```

---

### ⚙️ Backend Deployment (Render / Railway)

1. Push backend code to GitHub
2. Create a **New Web Service** on Render (or Railway)
3. Configure the service:

   * **Build Command:** `npm install`
   * **Start Command:** `npm start`
4. Add environment variables:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

5. Deploy the backend and copy the API URL

---

### 🗄️ MongoDB Setup

1. Create a cluster on **MongoDB Atlas**
2. Obtain the connection string
3. Add it to backend environment variables

---

### 🔗 Connecting Frontend & Backend

* Replace all `localhost` API URLs in the React app with the deployed backend URL
* Enable CORS in the backend:

```js
app.use(cors())
```

---

### 📐 Deployment Architecture

```text
Frontend → GitHub Pages
Backend  → Render / Railway
Database → MongoDB Atlas
```


