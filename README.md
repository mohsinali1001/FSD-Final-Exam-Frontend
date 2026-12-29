
# FSD Final Exam — Frontend

A reusable Full Stack Development exam project built with React. It provides authentication, protected routes, record management, form validation, and a dashboard.

## Tech Stack

- React
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- TanStack Query
- React Hook Form
- Zod
- Lucide React
- Vitest
- React Testing Library

## Features

- User registration and login
- JWT-based authentication
- Protected routes
- Role-based access control
- Dashboard overview
- Records CRUD operations
- Search and sorting
- Server-side pagination
- Form validation
- API error and loading states
- Automated tests

## Project Structure

```text
src/
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   └── providers.jsx
├── components/
│   ├── common/
│   └── layout/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── services/
│   └── records/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       └── services/
├── lib/
├── pages/
├── tests/
├── utils/
├── index.css
└── main.jsx
```

## Requirements

- Node.js 22 or later
- npm
- Running backend API

## Installation

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend root:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Run Development Server

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Backend Connection

The frontend communicates with the Express backend through Axios.

Default backend URL:

```text
http://localhost:5000/api/v1
```

Make sure the backend is running before testing authentication and record management.

## Environment Variables

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

## License

Created for Full Stack Development final examination preparation.
