const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");
const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;
const FRONT_END_URL = process.env.FRONT_END_URL;

const userRouter = require('./router/userRouter');
const serviceRouter = require('./router/serviceRouter');
const petRouter = require('./router/petRouter');
const bookingRouter = require('./router/bookingRouter');

const app = express();

app.use(express.json());
app.use(cors({ origin: FRONT_END_URL, methods: ["GET", "POST", "PUT", "DELETE"], allowedHeaders: ["Content-Type", "Authorization","x-access-token"] }));
app.get("/", (req, res) => {
  res.send("<h1>Welcome to SE NPRU Restful API</h1>");
});

// Routes
app.use('/api/v1/users', userRouter);
app.use('/api/v1/services', serviceRouter);
app.use('/api/v1/pets', petRouter);
app.use('/api/v1/bookings', bookingRouter);

//Connect to database
if (!DB_URL) {
  console.error("DB_URL is missing. PLease set it in your .env file.");
} else {
  mongoose
    .connect(DB_URL)
    .then(() => {
      console.log("Connected to MongoDB successfully");
    })
    .catch((error) => {
      console.error("MongoDB connection error", error.message);
    });
}



app.listen(PORT, () => {
  console.log("Server is running on http://localhost:" + PORT);
});