# MERNLearn - Online Learning Platform

A full-stack MERN (MongoDB, Express, React, Node.js) application for online learning where students can browse courses, enroll, and track their progress.

## Features

- **User Authentication**: Secure JWT-based login/registration
- **Course Catalog**: Browse available courses with search functionality
- **Course Details**: View detailed information about specific courses
- **Enrollment System**: One-click enrollment for courses
- **Student Dashboard**: Track progress and view enrolled courses
- **Responsive UI**: Built with Tailwind CSS and Framer Motion for a modern look

## Screenshots

### Home Page
![Home Page](image/Home-Page.png)

### Browse Courses
![Browse Courses](image/Browse-Course.png)

### Course Detail
![Course Detail](image/Course-Detail.png)

### Enrolled Course Detail
![Enrolled Course Detail](image/Enrolled-Course-Detail.png)

### User Dashboard
![User Dashboard](image/User-Dashbaord.png)

### Sign In
![Sign In](image/Sign-In.png)

### Sign Up
![Sign Up](image/Sign-Up.png)

## Tech Stack

- **Frontend**: React (Vite), React Router, Tailwind CSS, Framer Motion, Axios, Lucide React
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB running locally or a MongoDB Atlas URI

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

### Configuration

Create a `.env` file in the `server` directory with the following variables:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-learning
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Running the Application

1. Start the backend server (from the `server` directory):
   ```bash
   npm run dev
   ```

2. Start the frontend development server (from the `client` directory):
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Directory Structure

- `/server`: Node.js/Express backend API and MongoDB models
- `/client`: React frontend application built with Vite
