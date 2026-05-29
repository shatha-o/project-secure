const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  family: 4
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ DB Error:', err.message));
const PORT = process.env.PORT || 5000;
const authRoutes = require('./src/routes/auth');
app.use('/api/auth', authRoutes);
const userRoutes = require('./src/routes/user');
app.use('/api/user', userRoutes);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));