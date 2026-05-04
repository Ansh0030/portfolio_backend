require("dotenv").config();
const express = require("express");
const connectDB = require("./conifg/dbConfig");
const mailRouter = require("./route/mailer.route.js")
const cors = require("cors");
const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());
app.use("/api/v1/mail", mailRouter);
app.get("/", (req, res) => {
  res.send("Hello World!!");
});
connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
