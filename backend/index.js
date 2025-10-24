require('dotenv').config(); // safe for local dev

const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Make sure the variable name exactly matches Render's env
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  console.error("🚨 MONGO_URI is not defined! Check your Render environment variables.");
  process.exit(1);
}

// Connect to MongoDB
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server started at http://localhost:${PORT}`);
});
