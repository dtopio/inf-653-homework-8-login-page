const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Predefined users database
const users = {
    "admin": {
        username: "admin",
        password: "password123",
        fullName: "System Administrator",
        email: "admin@university.edu",
        bio: "Managing the campus network infrastructure."
    },
    "student_dev": {
        username: "student_dev",
        password: "dev_password",
        fullName: "Jane Developer",
        email: "jane.d@student.edu",
        bio: "Full-stack enthusiast and coffee drinker."
    }
};

// Middleware setup
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser('your-secret-key-here'));
app.use(session({
    secret: 'your-session-secret-key-here',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        secure: false, // Set to true if using HTTPS
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Custom Handlebars helper for equality check
const hbs = require('hbs');
hbs.registerHelper('eq', function(a, b) {
    return a === b;
});

// Authentication middleware
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};

// Home route
app.get('/', (req, res) => {
    const theme = req.signedCookies.theme || 'light';
    const user = req.session.user || null;
    res.render('index', { 
        user,
        theme,
        currentPath: '/'
    });
});

// Login GET route
app.get('/login', (req, res) => {
    const theme = req.signedCookies.theme || 'light';
    const error = req.query.error || null;
    res.render('login', { 
        error,
        theme,
        currentPath: '/login'
    });
});

// Login POST route
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
        return res.redirect('/login?error=Username and password are required');
    }

    // Check credentials
    if (users[username] && users[username].password === password) {
        // Store user in session (excluding password for security)
        req.session.user = {
            username: users[username].username,
            fullName: users[username].fullName,
            email: users[username].email,
            bio: users[username].bio
        };
        res.redirect('/profile');
    } else {
        res.redirect('/login?error=Invalid username or password');
    }
});

// Logout route
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.redirect('/profile');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login?message=You have been logged out');
    });
});

// Profile route (protected)
app.get('/profile', isAuthenticated, (req, res) => {
    const theme = req.signedCookies.theme || 'light';
    const user = req.session.user;
    res.render('profile', { 
        user,
        theme,
        currentPath: '/profile'
    });
});

// Toggle theme route
app.get('/toggle-theme', (req, res) => {
    const currentTheme = req.signedCookies.theme || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Set signed httpOnly cookie
    res.cookie('theme', newTheme, {
        signed: true,
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 365 // 1 year
    });

    // Redirect back to referrer or home
    const referrer = req.query.referrer || '/';
    res.redirect(referrer);
});

// 404 Error handling
app.use((req, res) => {
    const theme = req.signedCookies.theme || 'light';
    res.status(404).render('404', { 
        theme,
        currentPath: req.path
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
