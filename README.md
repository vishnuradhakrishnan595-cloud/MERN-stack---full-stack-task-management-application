# MERN Stack Project

A full-stack Task Management Application built using MongoDB, Express.js, React.js, and Node.js. This project is developed step by step to learn the complete MERN stack.

## Tech Stack

- **MongoDB** – NoSQL database
- **Express.js** – Backend web framework
- **React.js** – Frontend library
- **Node.js** – JavaScript runtime
- **Vite** – React development and build tool
- **Git & GitHub** – Version control

## Project Structure

```text
MERN stack/
│
├── client/          # React frontend
│
├── server/          # Node.js backend
│
└── .gitignore
```

## 1. Frontend Setup

Navigate to the client folder:

```bash
cd client
```

Create React application:

```bash
npm create vite@latest . -- --template react
```

Install dependencies:

```bash
npm install
```

**Why install?**

- `npm create vite` – Creates the React project using Vite.
- `npm install` – Installs all packages listed in package.json.

Start frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## 2. Backend Setup

Navigate to the server folder:

```bash
cd server
```

Initialize Node.js:

```bash
npm init -y
```

**Why?** Creates package.json to manage backend project details and dependencies.

### Install packages

```bash
npm install express mongoose cors dotenv
```

| Package | Purpose |
|---|---|
| Express | Create backend server and APIs |
| Mongoose | Connect and interact with MongoDB |
| CORS | Allow frontend-backend communication |
| dotenv | Manage environment variables |

Install development dependency:

```bash
npm install -D nodemon
```

**Nodemon:** Automatically restarts the server when code changes.

Install authentication packages:

```bash
npm install bcryptjs jsonwebtoken
```

| Package | Purpose |
|---|---|
| bcryptjs | Hash user passwords |
| jsonwebtoken | Handle JWT authentication |

## 3. Run Backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

## Learning Objectives

- React components, props and Hooks
- Node.js and Express
- REST API development
- MongoDB and Mongoose
- CRUD operations
- Frontend and backend integration
- JWT authentication
- Password hashing
- Git and GitHub

---

**Project Status:** Under Development

**Goal:** Learn full-stack MERN development by building a real-world application step by step.
