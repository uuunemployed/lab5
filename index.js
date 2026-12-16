import express from "express";

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(5000, () => console.log("Сервер працює на порту 5000"));