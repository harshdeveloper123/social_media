# Social Media Application

A social media application built with Node.js, Express, and MongoDB.

## Features

- User authentication and authorization
- Create, read, update, and delete posts
- Like and comment on posts
- Follow/unfollow users
- User profiles
- Image uploads

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update the environment variables
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
social_media/
├── src/
│   ├── config/          # Configuration files (database, etc.)
│   ├── controllers/     # Route controllers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middlewares/     # Custom middlewares
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── public/              # Static files
│   └── uploads/         # Uploaded files
├── logs/                # Application logs
├── tests/               # Test files
├── .env                 # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

(To be documented)

## License

ISC
