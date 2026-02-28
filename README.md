# Task Management Application

A React application featuring a Login Page and Dashboard Page for task management.

## Features

- **Login Page**: User authentication with the REST API
- **Dashboard Page**: Task management interface with statistics and task cards
- **Responsive Design**: Built with Tailwind CSS
- **Protected Routes**: Dashboard accessible only after login

## Tech Stack

- React 18
- Vite
- React Router DOM
- Tailwind CSS

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## API Integration

Base URL: `https://task-api-eight-flax.vercel.app`

### Login Endpoint
- **POST** `/api/login`
- Body: `{ "email": "user@example.com", "password": "password" }`
- Response: `{ "token": "jwt_token" }`

### Dashboard Endpoint
- **GET** `/api/dashboard`
- Headers: `Authorization: Bearer {token}`
- Response: `{ "tasks": [...] }`

## Design Reference

Dashboard design based on: [Dribbble - Task Management Dashboard](https://dribbble.com/shots/25241984-Task-Management-Dashboard)

## Project Structure

```
src/
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx
├── App.jsx
├── main.jsx
└── index.css
```
