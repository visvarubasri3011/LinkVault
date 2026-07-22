require("dotenv").config();
const cors=require("cors");
const express = require("express");
const connectDB = require("./config/db");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Welcome to LinkVault Backend!");
});

app.use("/resources", resourceRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});