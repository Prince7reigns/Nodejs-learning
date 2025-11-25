# URL Shortener

A full-stack URL shortener application built with Node.js, Express, MongoDB, and EJS for server-side rendering. This project demonstrates authentication, authorization, database integration, and dynamic views.

## Features

- **User Authentication**: Sign up and log in with JWT-based authentication.
- **Authorization**: Role-based access control (NORMAL and ADMIN roles).
- **URL Shortening**: Generate short URLs for long links.
- **Analytics**: Track visit history and click counts for shortened URLs.
- **Server-Side Rendering**: Uses EJS templates for dynamic HTML rendering.
- **MongoDB Integration**: Stores users and URLs with Mongoose ODM.
- **Middleware**: Custom authentication and role verification middleware.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Views**: EJS (Embedded JavaScript Templates)
- **Other Libraries**: shortid for generating short IDs, cookie-parser for handling cookies

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd short-url
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up MongoDB:
   - Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017/short-url`
   - Or update the connection string in `index.js`

4. Start the server:
   ```
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

5. Open your browser and navigate to `http://localhost:8001`

## Usage

### User Registration and Login
- Visit `/signup` to create a new account.
- Visit `/login` to log in with existing credentials.
- After login, users can generate short URLs and view their own URLs.

### Generating Short URLs
- On the home page (`/`), enter a URL and submit to generate a short URL.
- The short URL will be displayed, e.g., `http://localhost:8001/url/abc123`

### Viewing URLs
- NORMAL users see only their own URLs.
- ADMIN users can view all URLs at `/urls/admin`.

### Analytics
- Access analytics for a short URL at `/url/analytics/:shortId`

## API Endpoints

### User Routes
- `POST /user` - User signup
- `POST /user/login` - User login

### URL Routes (Protected)
- `POST /url/` - Generate new short URL
- `GET /url/:shortId` - Redirect to original URL
- `GET /url/analytics/:shortId` - Get analytics for short URL

### Static Routes
- `GET /` - Home page (user's URLs)
- `GET /signup` - Signup page
- `GET /login` - Login page
- `GET /urls/admin` - Admin view (all URLs)

## Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required),
  role: String (default: "NORMAL")
}
```

### URL Model
```javascript
{
  shortUrl: String (required, unique),
  redireactUrl: String (required),
  visitHistory: [{ timestamp: Number }],
  user: ObjectId (ref: "users")
}
```

## Authentication & Authorization

- **Authentication**: Uses JWT tokens stored in cookies.
- **Authorization**: Middleware checks user roles for protected routes.
- **Roles**: NORMAL (can create/view own URLs), ADMIN (can view all URLs).

## Server-Side Rendering with EJS

- Templates are located in the `views/` directory.
- `index.ejs`: Main page showing URL list and generation form.
- `login.ejs`: Login form.
- `signup.ejs`: Signup form.
- Express renders these templates with data passed from controllers.

## Project Structure

```
short-url/
├── controllers/     # Request handlers
├── Db/              # Database connection
├── middleware/      # Authentication and file upload middleware
├── models/          # Mongoose schemas
├── routes/          # Express routes
├── service/         # JWT utilities
├── views/           # EJS templates
├── uploads/         # Uploaded files storage for multer
├── index.js         # Main server file
├── package.json     # Dependencies
└── README.md        # This file
```

## Learning Outcomes

This project covers:
- **Authentication**: Implementing JWT-based auth with cookies.
- **Authorization**: Role-based access control.
- **MongoDB**: Schema design, CRUD operations with Mongoose.
- **Server-Side Rendering**: Using EJS for dynamic HTML generation.
- **Views**: Structuring and rendering templates with data.
- **Middleware**: Creating custom middleware for auth checks and file uploads.
- **RESTful APIs**: Building endpoints for user and URL management.
- **File Upload Handling**: Integrating multer for multipart/form-data processing.

└── README.md        # This file

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License
