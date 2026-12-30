# Short URL

A URL shortener built using Node.js, Express, MongoDB, and Mongoose.

This project converts long URLs into short, unique links. When someone visits a generated link, they are redirected to the original URL. It also stores click timestamps to keep track of link activity.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Nano ID

## Features

- Generate unique short URLs
- Redirect users to the original URL
- Store URL data in MongoDB
- Track clicks with timestamps

## Setup

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd short-url
npm install
```

Create a `.env` file in the root directory and add your MongoDB connection string:

```env
MONGO_URL=your_mongodb_connection_string
```

Start the server:

```bash
node index.js
```

The server will run at `http://localhost:3000`.

## Purpose

This is my first backend project. I built it to get hands-on experience with Express, REST APIs, MongoDB, and Mongoose while understanding how URL shorteners work behind the scenes.

More projects to come.
