const express = require("express");
const cors = require("cors");

const songsRouter = require("./router/songs.router");
const authRouter = require("./router/auth.router");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", songsRouter);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Song Mood API is running");
});

module.exports = app;
