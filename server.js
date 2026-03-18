const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Docker Demo Running 🚀");
});

app.get("/api", (req, res) => {
  res.json({
    message: "This API is running inside a Docker container",
    status: "success"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});