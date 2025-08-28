# LeadMasters Exam App (Option 1)

A minimal full-stack exam-taking module implementing Option 1:
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: MongoDB

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
# ensure MongoDB is running locally at mongodb://localhost:27017
npm run seed
npm run dev
```
This starts the API at `http://localhost:5000`.

### 2) Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Features Implemented
- JWT auth (register/login)
- Start Exam (randomized questions from DB)
- MCQ display
- Next/Previous navigation
- 30-minute timer with auto-submit
- Score calculation and result page

## Notes
- Use the seed script to preload sample questions.
- Adjust exam duration via `EXAM_DURATION_MINUTES` in `backend/.env`.
- Include the generated Postman collection steps from the README endpoints.




### Kothapally Nithin author