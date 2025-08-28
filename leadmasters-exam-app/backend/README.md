# LeadMasters Exam API (Backend)

## Setup
1. Copy `.env.example` to `.env` and update values if needed.
2. Install deps:
   ```bash
   cd backend
   npm install
   ```
3. Seed sample questions:
   ```bash
   npm run seed
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```

## Endpoints
- `POST /api/auth/register` `{ username, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/exam/start` (Bearer token) → `{ examId, questions[], startedAt, durationMs }`
- `POST /api/exam/submit` (Bearer token) `{ examId, answers: [{questionId, selectedOption}] }`
- `GET /api/exam/result/:id` (Bearer token)
