require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');

const authRoutes  = require('./routes/authRoutes');
const quoteRoutes = require('./routes/quotes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth',   authRoutes);
app.use('/api/quotes', quoteRoutes);

app.get('/', (req, res) => res.send('Konect Backend Running'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.log('MongoDB error:', err));