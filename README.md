# NeuroCaption AI

NeuroCaption AI is a Node.js + Express + EJS full-stack web app for generating Instagram captions from uploaded images. The app includes authentication, image upload, AI caption generation, user dashboards, admin controls, and a premium dark glassmorphic UI.

## Features

- User authentication with JWT and cookie-based sessions
- Image upload using Multer
- AI-driven caption generation via Google Gemini (`@google/genai`)
- User dashboard with caption history, copy, and delete actions
- Admin dashboard for managing users and viewing audit logs
- EJS templates with dark glassmorphism and neon theme
- Responsive UI for desktop and mobile

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB connection URI
- Google Gemini API key

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root with the following values:

```env
MONGO_URI=your-mongodb-uri
JWT_SECRET=your-jwt-secret
GOOGLE_GEMINI_KEY=your-google-gemini-api-key
```

### Run the app

```bash
npm start
```

The app will run on `http://localhost:3000` by default.

## Project Structure

- `server.js` - App entrypoint
- `src/app.js` - Express setup, middleware, routes, and view engine
- `src/routes/` - Route definitions for auth, secure admin/user, and caption actions
- `src/controllers/` - Controller logic for authentication, caption generation, and admin/user dashboards
- `src/db/` - MongoDB models and connection logic
- `src/services/` - Multer upload configuration and AI service integration
- `views/` - EJS templates for all pages
- `uploads/` - Stored uploaded images

## Dependencies

- `express`
- `dotenv`
- `cookie-parser`
- `mongoose`
- `bcrypt`
- `jsonwebtoken`
- `multer`
- `ejs`
- `@google/genai`

## Notes

- Keep `.env` private and do not commit it to version control
- The `uploads/` folder is excluded by `.gitignore` so uploaded files are not tracked
- Customize the prompt logic in `src/services/ai.service.js` for different caption styles

## License

This project uses the ISC license.
