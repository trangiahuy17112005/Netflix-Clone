# Netflix Clone

A full-stack Netflix-style streaming UI built with React, Vite, Firebase Authentication, Redux Toolkit, TMDB, Express, and MongoDB.

## Features

### Authentication

- Sign up with Firebase Authentication
- Log in with email and password
- Session-aware route redirects for protected flows
- Sign out from the global navigation

### Browsing Experience

- Hero landing page for featured content
- Separate pages for:
  - Home
  - Movies
  - TV Shows
  - My List
  - Player
- Horizontal movie sliders grouped into multiple sections
- Responsive movie cards with hover preview UI

### TMDB Integration

- Fetch movie genres from TMDB
- Fetch TV genres from TMDB
- Fetch trending movies
- Fetch trending TV shows
- Filter movies by genre
- Filter TV shows by genre

### My List Integration

- Add a movie to the liked list from the card action controls
- Remove a movie from the liked list
- Load all liked movies for the authenticated user
- Persist liked movies in MongoDB through the backend API

## Tech Stack

### Frontend

- React 19
- Vite
- React Router DOM
- Redux Toolkit
- React Redux
- Styled Components
- Axios
- Firebase Authentication
- React Icons
- Tailwind CSS (Vite integration present, while the UI is primarily styled with Styled Components)

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- CORS
- Nodemon

## Architecture

The project uses a split-responsibility approach:

- **TMDB** is the catalog source for movies, genres, and TV shows.
- **Firebase Authentication** handles sign-up, sign-in, and client-side session state.
- **Express + MongoDB** handle user-specific persistence for liked movies.
- **Redux Toolkit** manages frontend global state for catalog data and liked movies.


## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/trangiahuy17112005/Netflix-Clone.git
cd "Netflix-Clone"
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

### 4. Configure environment files

- Copy `client/.env.example` to `client/.env`
- Copy `backend/.env.example` to `backend/.env`
- Fill in your TMDB, Firebase, and MongoDB values

### 5. Start MongoDB

Make sure your MongoDB server is running locally, or point `MONGODB_URI` to MongoDB Atlas.

### 6. Run the backend

```bash
cd backend
npm run dev
```

### 7. Run the frontend

```bash
cd client
npm run dev
```

## Project Structure

The structure below documents the full project-owned layout currently present in the repository. Dependency directories are included as folders but intentionally not expanded file-by-file.

```text
Netflix Clone/
|-- README.md
|-- client/
|   |-- .env.example
|   |-- .gitignore
|   |-- eslint.config.js
|   |-- index.html
|   |-- package-lock.json
|   |-- package.json
|   |-- README.md
|   |-- vite.config.js
|   |-- node_modules/
|   |-- public/
|   |   |-- favicon.svg
|   |   |-- icons.svg
|   |   `-- video.mp4
|   `-- src/
|       |-- App.jsx
|       |-- index.css
|       |-- main.jsx
|       |-- assets/
|       |   |-- card.jpg
|       |   |-- hero.png
|       |   |-- home.jpg
|       |   |-- homeTitle.webp
|       |   |-- login.jpg
|       |   |-- logo-logomark.png
|       |   |-- logo.png
|       |   |-- react.svg
|       |   `-- vite.svg
|       |-- components/
|       |   |-- BackgroundImage.jsx
|       |   |-- Card.jsx
|       |   |-- CardSlider.jsx
|       |   |-- Header.jsx
|       |   |-- Navbar.jsx
|       |   |-- NotAvailable.jsx
|       |   |-- SelectGenre.jsx
|       |   `-- Slider.jsx
|       |-- pages/
|       |   |-- Movies.jsx
|       |   |-- Netflix.jsx
|       |   |-- Player.jsx
|       |   |-- Signin.jsx
|       |   |-- Signup.jsx
|       |   |-- TVShows.jsx
|       |   `-- UserListedMovies.jsx
|       |-- store/
|       |   `-- index.jsx
|       `-- utils/
|           |-- constants.jsx
|           `-- firebase-config.jsx
|-- backend/
|   |-- .env.example
|   |-- .gitignore
|   |-- package-lock.json
|   |-- package.json
|   |-- server.js
|   |-- controllers/
|   |   `-- UserController.js
|   |-- models/
|   |   `-- UserModel.js
|   |-- routes/
|   |   `-- UserRoutes.js
|   `-- node_modules/
`-- .git/
```

## Data Flow

### Catalog Flow

1. The frontend requests genres and trending content from TMDB
2. Redux stores the normalized movie data
3. Page-level components pass data into slider components
4. `Card` renders movie interactions

### My List Flow

1. An authenticated user clicks the add button on a card
2. The frontend sends `POST /api/user/add`
3. The backend upserts the user and stores the movie in MongoDB
4. The `My List` page fetches saved movies using `GET /api/user/liked/:email`
5. Removing a movie sends `PUT /api/user/remove`




## Authoring Standard

This repository is structured as a portfolio-ready full-stack application with clear separation of concerns, environment-driven configuration, and incremental feature integration across frontend and backend layers.

## Author

**Tran Gia Huy**

- GitHub: [trangiahuy17112005](https://github.com/trangiahuy17112005)
