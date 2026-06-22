const express = require("express");
const cors = require("cors");
require("dotenv").config();
const partRoutes = require("./routes/partRoutes");
const configurationRoutes = require(
  "./routes/configurationRoutes"
);

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "CycleForge API Running"
  });
});

app.use("/api/parts", partRoutes);
app.use(
  "/api/configurations",
  configurationRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});