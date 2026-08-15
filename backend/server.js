const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// 1. Load environment variables
dotenv.config();

// 2. Connect to MongoDB
connectDB();

// 3. Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// 4. Configure robust CORS (supports Vite, React dev ports, local IPs, and deployed domain)
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:3000',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow non-browser requests (Postman, curl, backend-to-backend)
      if (!origin) return callback(null, true);

      const cleanOrigin = origin.replace(/\/$/, '');

      // Check if origin matches allowed list or any localhost/127.0.0.1 port
      const isAllowed =
        allowedOrigins.some((o) => o.replace(/\/$/, '') === cleanOrigin) ||
        cleanOrigin.startsWith('http://localhost:') ||
        cleanOrigin.startsWith('http://127.0.0.1:');

      if (isAllowed) {
        return callback(null, true);
      } else {
        console.warn(`[CORS Blocked Origin]: ${origin}`);
        return callback(new Error('Blocked by CORS policy'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// 5. Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 6. Base API health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ExpenseFlow API is running smoothly'
  });
});

// 7. Mount API feature routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/expenses', require('./routes/expenseRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// 8. Global 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found on this server`
  });
});

// 9. Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[ExpenseFlow Error]:', err.message);

  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 10. Start the server
app.listen(PORT, () => {
  console.log(`[ExpenseFlow Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});