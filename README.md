# MERN Todo App with Redux

A full-stack todo list application built with the MERN stack (MongoDB, Express, React, Node.js) and Redux Toolkit for state management.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Persistent storage with MongoDB
- ✅ Redux state management

## Project Structure

```
taskfive/
├── server/                 # Backend (Express + MongoDB)
│   ├── models/
│   │   └── Todo.js        # Mongoose model
│   ├── routes/
│   │   └── todoRoutes.js  # API routes
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env               # Environment variables
│
└── client/                 # Frontend (React + Redux)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TodoForm.js
    │   │   ├── TodoItem.js
    │   │   └── TodoList.js
    │   ├── redux/
    │   │   ├── store.js
    │   │   └── todoSlice.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Getting Started

### 1. Start MongoDB

Make sure MongoDB is running on your local machine:
```bash
mongod
```

Or update the `MONGODB_URI` in `server/.env` to point to your MongoDB Atlas cluster.

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Start the Backend Server

```bash
npm run dev
```

The server will start on http://localhost:5000

### 4. Install Frontend Dependencies

Open a new terminal:
```bash
cd client
npm install
```

### 5. Start the Frontend

```bash
npm start
```

The React app will open on http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/todos | Get all todos |
| POST | /api/todos | Create a new todo |
| PATCH | /api/todos/:id | Update a todo |
| DELETE | /api/todos/:id | Delete a todo |

## Technologies Used

### Backend
- Express.js - Web framework
- Mongoose - MongoDB ODM
- CORS - Cross-origin resource sharing
- dotenv - Environment variables

### Frontend
- React 18 - UI library
- Redux Toolkit - State management
- React-Redux - React bindings for Redux
- Axios - HTTP client

## License

MIT
