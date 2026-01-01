## Mini Sports Platform

A full-stack Mini Sports Platform where users can register, login, view sports matches, and manage favorites.
Built with React, Node.js, Express, and PostgreSQL, following clean backend design and JWT-based authentication.

## Features

User registration & login (JWT authentication)
View list of sports matches
Filter matches by sport
Add / view favorite matches
Secure API with protected routes
PostgreSQL relational database with foreign keys
Production-ready frontend build

## Tech Stack
# Frontend

React (Create React App)
Axios
JavaScript (ES6)

# Backend

Node.js
Express.js
PostgreSQL
JWT Authentication
bcrypt (password hashing)

# Project Structure

mini-sports-platform/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   └── App.js
│   └── package.json

# Prerequisites

Make sure the following are installed:

Node.js (v18+ recommended)
npm
PostgreSQL (v15 or v16)
Git

## Step-by-Step Setup Guide

# Clone the Repository

git clone https://github.com/<your-username>/mini-sports-platform.git
cd mini-sports-platform

# Backend Setup

Install Dependencies:
cd backend
npm install

# Environment Variables

Create a .env file inside backend/:

PORT=5000
DATABASE_URL=postgresql://postgres:Chandra123@localhost:5432/sportsdb
JWT_SECRET=cbfa4ba9183eff0badcbacf6ff719fcc24c2586316f7b85a102c554f623d566c

Replace <your_password> with your PostgreSQL password.

## Create Database & Tables

# Open PostgreSQL terminal:

     psql -U postgres
     
 # Run    

 CREATE DATABASE sportsdb;
\c sportsdb

# Create tables:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password_hash TEXT
);

CREATE TABLE matches (
  id SERIAL PRIMARY KEY,
  sport VARCHAR(50),
  league VARCHAR(100),
  team_a VARCHAR(100),
  team_b VARCHAR(100),
  start_time TIMESTAMP
);

CREATE TABLE favorites (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  match_id INT REFERENCES matches(id),
  UNIQUE(user_id, match_id)
);

# Seed Match Data

node seed.js

# Expected:

Matches seeded successfully

## Start Backend Server
npm run dev


# Expected:

PostgreSQL connected
Server running on port 5000

# Frontend Setup
cd ../frontend
npm install
npm start


# Open in browser:

http://localhost:3000

# Production Build (Frontend)
npm run build

# Output:

Compiled successfully.

## API Endpoints

# Auth
Method	      Endpoint	      Description
POST	        /auth/register	Register new user
POST	        /auth/login	    Login and get JWT

# Matches
Method	      Endpoint	     Description
GET	          /matches	     Get all matches

# Favorites
Method	         Endpoint	        Description
POST	           /favorites/:id	  Add match to favorites
GET	             /favorites	      Get user favorites

# All protected routes require:

Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc2NzI3OTUwMCwiZXhwIjoxNzY3MzY1OTAwfQ.b1qjxyFTwbB1H1ptXyZk9XQ...


## Testing the Application

# Register User

POST /auth/register

# Login User

POST /auth/login

# View Matches

GET /matches

# Add Favorite 

POST /favorites/:id

## Key Design Decisions

PostgreSQL foreign keys ensure data integrity
JWT authentication for stateless security
Single-file React frontend for clarity and demo purposes
Backend follows MVC structure
ESLint warnings intentionally suppressed where safe

## Notes

.env file is intentionally ignored from GitHub
Database seed clears dependent tables in correct order
App is production-ready and scalable

## Submission Checklist

 Backend running successfully
 PostgreSQL connected
 Frontend working
 Production build generated
 Code pushed to GitHub
 README included
