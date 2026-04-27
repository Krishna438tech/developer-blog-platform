# Developer Blog Platform

A fullstack developer blog platform built using Node.js, Express, MongoDB, JWT Authentication, REST APIs and EJS.

## Features

- User register and login
- Password hashing using bcrypt
- JWT authentication
- Protected routes
- User profile view and update
- Create blog post
- View all blog posts
- View single blog post
- Update own post
- Delete own post
- Like / Unlike post
- Comment system
- Search posts
- Pagination
- EJS frontend

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- EJS
- CSS

## API Endpoints

### Auth

POST /api/auth/register  
POST /api/auth/login  

### Posts

POST /api/posts  
GET /api/posts  
GET /api/posts/:id  
PUT /api/posts/:id  
DELETE /api/posts/:id  

## EJS Pages

/register  
/login  
/dashboard  
/profile  
/posts/create  
/posts/:id  
/posts/:id/edit  

