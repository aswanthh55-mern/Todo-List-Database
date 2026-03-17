const express = require("express");
const connectDb = require("../server/config/db")
const mongoose = require("mongoose")
const cors = require("cors");
const todoRoutes = require("./routes/todoRoutes")

const app = express();

require('dotenv').config()
connectDb();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/todo",todoRoutes);






app.listen(PORT, () => {
    console.log(`sever running at http://localhost:${PORT}`);

})