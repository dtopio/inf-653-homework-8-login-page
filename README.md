# Express.js Authentication and State Management

A server-side web application demonstrating user authentication, session persistence, and client-side state management using signed cookies in Express.js.

## Features

✅ **User Authentication**
- Login/Logout functionality
- Credential validation against predefined users
- Session management with express-session

✅ **Protected Routes**
- Authentication middleware to protect routes
- User profile page accessible only to logged-in users

✅ **Theme Management**
- Dark/Light mode toggle
- Persistent theme storage using signed cookies
- Theme preference persists across sessions

✅ **Security Features**
- Signed cookies with httpOnly flag
- Session secrets
- Password protection

## Project Structure

```
homework-8-login-page/
├── app.js                          # Main server file
├── package.json                    # Dependencies
├── .gitignore                      # Git ignore file
├── README.md                       # This file
├── views/
│   ├── layout.hbs                  # Main layout template
│   ├── login.hbs                   # Login page
│   ├── profile.hbs                 # User profile page
│   ├── index.hbs                   # Home page
│   └── 404.hbs                     # 404 error page
└── public/
    └── css/
        ├── styles.css              # Main styles
        └── themes.css              # Light/Dark theme styles
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

### Demo Credentials

Use these credentials to test the application:

**Admin Account:**
- Username: `admin`
- Password: `password123`

**Student Account:**
- Username: `student_dev`
- Password: `dev_password`

### Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page |
| `/login` | GET | Login form |
| `/login` | POST | Process login |
| `/logout` | GET | Logout user |
| `/profile` | GET | User profile (protected) |
| `/toggle-theme` | GET | Toggle dark/light theme |

## Technical Details

### Authentication Flow

1. User submits login form with username and password
2. Server validates credentials against predefined users object
3. If valid, user data is stored in `req.session.user`
4. User is redirected to `/profile` page
5. If invalid, user is redirected to login with error message

### Session Management

- Uses `express-session` middleware
- Session data stored in memory (for production, use persistent storage)
- Session cookie named `connect.sid`
- Session timeout: 24 hours

### Theme Management

- Toggle theme via `/toggle-theme` route
- Theme preference stored as signed cookie
- Cookie name: `theme` (values: `light` or `dark`)
- Cookie is httpOnly for security
- Cookie is signed with secret key
- Default theme: `light`
- Cookie expiration: 1 year

### Protected Routes

The application uses authentication middleware to protect the `/profile` route:

```javascript
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};
```

## Security Considerations

1. **Signed Cookies**: Theme cookies are signed to prevent tampering
2. **httpOnly Flag**: Cookies are set with httpOnly flag to prevent XSS attacks
3. **Session Secrets**: Strong secrets are used for session and cookie signing
4. **Password Storage**: In production, use bcrypt or similar hashing algorithms
5. **HTTPS**: Recommended for production deployment

## Customization

### Changing Secrets

Edit the secrets in `app.js`:
- Line 26: `cookieParser('your-secret-key-here')`
- Line 27: `secret: 'your-session-secret-key-here'`

Replace with strong, unique secrets for production.

### Adding More Users

Edit the `users` object in `app.js`:

```javascript
const users = {
    "username": {
        username: "username",
        password: "password",
        fullName: "Full Name",
        email: "email@example.com",
        bio: "User bio"
    }
};
```

### Modifying Theme Colors

Edit `public/css/themes.css` to customize light and dark theme colors.

## Dependencies

- **express**: Web application framework
- **express-session**: Session management middleware
- **cookie-parser**: Cookie parsing middleware
- **hbs**: Handlebars template engine

## Development Dependencies

- **nodemon**: Auto-reload development server

## Error Handling

- Login errors redirect to `/login` with error message
- Invalid routes redirect to 404 page
- Non-authenticated users trying to access `/profile` are redirected to `/login`

## Browser Support

Modern browsers with:
- Cookie support enabled
- JavaScript enabled (for enhanced functionality)

## Future Enhancements

- Database integration for persistent user storage
- Password hashing with bcrypt
- Remember me functionality
- Email verification
- Password recovery
- User registration
- User profile editing
- Two-factor authentication

## Notes

- This application uses in-memory session storage (not suitable for production)
- For production, use a persistent session store (Redis, MongoDB, etc.)
- Update secrets to strong random strings before deployment
- Consider using HTTPS in production

## License

ISC

## Author

Your Name / Assignment for INF 653 - Backend Web Development
