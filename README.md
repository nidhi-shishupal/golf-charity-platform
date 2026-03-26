# Golf Charity Subscription Platform

A full-stack web application that combines golf performance tracking, charity contributions, and a draw-based reward system.

This project is built as part of a full-stack development assignment based on a Product Requirements Document (PRD).

---

## Live Demo

- 🌐 Frontend: https://your-vercel-url
- ⚙️ Backend: https://your-render-url

---

## Test Credentials

### User
- Email: user@gmail.com  
- Password: 123456  

### Admin
- Email: admin@gmail.com  
- Password: 123456  

---

## Features

### User Features
- User Registration & Login (JWT Authentication)
- Secure Logout functionality
- Add and track golf scores
- View dashboard:
  - Total Score
  - Latest Score
  - Rank
  - Subscription Status
  - Selected Charity
  - Total Winnings
- Select preferred charity
- Participate in draw system

---

### Admin Features
- View all registered users
- View all charities
- Run draw system
- Role-based access control (Admin only)

---

### Security Features
- JWT-based authentication
- Role-based route protection (Admin/User)
- Sensitive data secured using environment variables
- `.gitignore` configured to prevent exposure of secrets

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router

### Backend
- Spring Boot
- REST APIs
- JWT Authentication

### Database
- PostgreSQL

### Deployment
- Frontend: Vercel
- Backend: Render

---

## Project Structure


golf-charity-project/
│
├── client/ # React frontend
├── server/ # Spring Boot backend
└── README.md

---

## Setup Instructions

### Backend Setup

cd server
mvn spring-boot:run

---

### Frontend Setup
cd client
npm install
npm run dev

---

## Environment Variables

### Frontend (client/.env)
VITE_API_URL=http://localhost:8080/api
VITE_RAZORPAY_KEY=your_key

### Backend (application.properties)
spring.datasource.url=YOUR_DB_URL
spring.datasource.username=YOUR_DB_USER
spring.datasource.password=YOUR_DB_PASSWORD

spring.mail.username=YOUR_EMAIL
spring.mail.password=YOUR_APP_PASSWORD

jwt.secret=YOUR_SECRET_KEY

razorpay.key=YOUR_KEY
razorpay.secret=YOUR_SECRET

---

## Key Functional Highlights

- Full-stack integration between React and Spring Boot
- Secure authentication and authorization flow
- Admin panel with restricted access
- Dynamic dashboard with real-time data
- Clean, modern UI with glass morphism design
- Scalable architecture for future enhancements

---

## Limitations & Future Improvements

Due to time constraints, some advanced features from the PRD are partially implemented or simplified:

- Advanced draw algorithm (3/4/5 match logic)
- Monthly draw scheduling
- Payment gateway integration (Stripe/Razorpay full flow)
- Winner verification workflow (UI + approval system)
- Charity contribution percentage logic
- Analytics and reporting dashboard

The project is structured to allow easy extension of these features.

---

## Future Enhancements
- Implement full draw logic with prize tiers
- Add payment gateway integration
- Build complete admin analytics dashboard
- Enable winner proof upload and verification
- Improve mobile responsiveness and animations

---

## Assignment Context

This project was developed as part of a full-stack development selection process based on a detailed PRD provided by Digital Heroes.

---

## Author

Nidhi Shishupal

---