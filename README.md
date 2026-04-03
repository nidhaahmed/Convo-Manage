# ConvoManage – Online Conference Management System

A premium full stack web application for effortless conference management. Built with modern UI/UX design and scalable clean architecture.

## 🚀 Built With
- **Frontend**: React.js, Tailwind CSS (Custom Theme), Lucide Icons, Axios.
- **Backend**: Node.js, Express.js, JWT Authentication, Bcrypt.
- **Database**: MongoDB (Mongoose ODM).

## 🛠 Features
- **Role-Based Access Control (RBAC)**: Admin, Speaker, Attendee roles.
- **Interactive Dashboard**: Role-specific statistics and session monitoring.
- **Session Scheduling**: Admin can manage sessions with conflict prevention.
- **Speaker Management**: Dedicated onboarding for keynote speakers.
- **Session Registration**: Attendees can browse and join sessions.
- **Premium UI**: Dark mode, Glassmorphism, and Fluid Animations.

## ⚙️ Setup Instructions

### Backend (Port 5000)
1. `cd backend`
2. `npm install`
3. Create a `.env` file (one is provided, update `MONGO_URI` if needed).
4. `node server.js` or `npm start`

### Frontend (Port 5173 / Vite)
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 📡 API Endpoints Summary

### Auth
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Authenticate
- `GET /api/auth/profile` - Get current session

### Speakers
- `GET /api/speakers` - List all
- `POST /api/speakers` - Add (Admin)

### Sessions
- `GET /api/sessions` - List schedule
- `POST /api/sessions` - Schedule (Admin)

### Registrations
- `POST /api/registration/register` - Join (Attendee)
- `GET /api/registration/my-sessions` - User schedule
- `GET /api/registration/stats` - Admin overview
