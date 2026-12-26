# Player Lagbe

"Player Lagbe" is Bangla for "player needed". Turf football groups often lose a player at the last minute. This web app lets them post an open spot so other players can find the game.

It is my own idea, built with React, Node.js, Express and MongoDB. There is also an [Android version](https://github.com/Disa44ay/player_lagbe_app).

## Features

- **Find a game:** posts show the venue, date, time, fee and contact number
- **Recruit:** ask for single players or for a whole team
- **Teams:** managers create a team with a logo and a list of players
- **Accounts:** sign-up and login with hashed passwords and JWT
- **Shop:** football items with a cart
- **Admin panel:** a separate React app to manage items, users, teams and posts

## Project structure

| Folder | What it holds |
|---|---|
| `frontend` | React app for players and managers |
| `admin` | React app for the admin panel |
| `backend` | Express API, MongoDB models and image uploads |

## Run it

1. Run `npm install` inside `backend`, `frontend` and `admin`.
2. Create `backend/.env` with `MONGODB_URI` and `JWT_SECRET`.
3. In `backend`, run `npm run server`. The API starts on port 4000.
4. In `frontend` and `admin`, run `npm run dev`.

The React apps call the old hosted API, which is offline. Change those addresses to `http://localhost:4000` to run everything locally.

## Status

This is a working prototype from January 2025. Next steps:

- Check the user's role on the admin API routes
- Move the API address into one setting
- Add checkout for shop orders

## Tech

React, Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Multer
