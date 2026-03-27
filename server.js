const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("Database se connect karne ki koshish kar raha hoon...");

// Connection logic
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Database se dosti ho gayi! ✅");
  })
  .catch((err) => {
    console.log("Lafda ho gaya connection mein ❌");
    console.error(err.message);
  });

app.get('/', (req, res) => {
    res.send("SCLA Backend is Running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server chalu hai port: ${PORT} par 🚀`);
});