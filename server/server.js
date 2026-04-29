const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const postRoutes = require('./routes/postRoutes');

dotenv.config();
const app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/posts', postRoutes);

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
