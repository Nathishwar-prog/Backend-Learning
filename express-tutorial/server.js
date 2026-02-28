const express = require("express");
require("dotenv").config(); // load env FIRST

const { errorHandler } = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnection");
const validateToken = require("./middleware/validateTokenHandler");

const app = express();
const port = process.env.PORT || 5000;

// Connect DB
connectDb();

// Middleware
app.use(express.json());

// Routes
app.use("/api/contacts", require("./routes/contactRouter"));
app.use("/api/users", require("./routes/userRouter"));

// Error handler
app.use(errorHandler);
// app.use(validateToken)

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
