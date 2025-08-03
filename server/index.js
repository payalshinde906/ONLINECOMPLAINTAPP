const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const dashboardRoutes = require('./routes/dashboard');
const authRoutes = require('./routes/authRoutes'); // for login/register
const complaintRoutes = require('./routes/complaintRoutes'); //  complaint routes

dotenv.config();

const app = express();

//  Middlewares
app.use(cors());
app.use(express.json()); // to parse JSON request body

// Routes
app.use('/api/auth', authRoutes); // example: /api/auth/login or /api/auth/register
app.use('/api/complaints', complaintRoutes); 
app.use('/api', dashboardRoutes);
app.use('/api/admin', require('./routes/admin'));


//  Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log(' MongoDB Connected');
}).catch((err) => {
  console.error(' MongoDB Connection Error:', err);
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
