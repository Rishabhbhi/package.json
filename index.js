const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Nagi AI server is running!");
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Nagi server running on port ${PORT}`);
});
