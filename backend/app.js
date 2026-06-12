const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");

const leadRoutes = require("./routes/leadRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes); 
app.use("/api/leads", leadRoutes);

app.get("/", (req, res) => {
  res.send("Lead Management Backend Running...");
});

module.exports = app;