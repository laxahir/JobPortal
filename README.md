# JobPortal

=======

# JobPortal API

A RESTful backend API for managing job applications. Built using Node.js, Express, and MongoDB.

## Features

- Candidate authentication with JWT
- Resume upload (PDF/DOCX, max 2MB) via Multer
- Apply for jobs and view your own applications
- Clean, modular code structure

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/laxahir/JobPortal.git
cd JobPortal/backend
```

### 2. Install dependencies

- npm install

### 3. Create a .env file in the root directory

## Sample .env file

- MONGO_URI=mongodb+srv://laxahir88:JobPortal@cluster0.1rz1c5g.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
- JWT_SECRET=Job_Portal
- PORT=5000

### 4. Start the server

- npm run dev

## API endpoints

### 1. Authentication (POST)

- Register - /auth/register
- Login - /auth/login

### 2. Resume (POST)

- Upload resume - /resume/upload

### 3. Jobs (POST)

- GET - Get all jobs - /jobs
- POST - Apply for a job - /jobs/apply/:id

### 4. Applications (GET)

- Get all applications of the logged-in candidate - /applications
