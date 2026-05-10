require("dotenv").config();
console.log("Shubham Sharma");
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Shubham Sharma");
});

app.get("/twitter", (req, res) => {
  res.send("Hello Buddy");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});
