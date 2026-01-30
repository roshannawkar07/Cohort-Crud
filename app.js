const express = require("express");
const app = express();
const noteModel = require("./models/notes.model");
app.use(express.json());

//Routes
app.get("/", (req, res) => {
  res.send("Home page");
});

//Create Note
app.post("/note", async (req, res) => {
  const { title, discription } = req.body;

  const note = await noteModel.create({
    title,
    discription,
  });

  res.status(201).json({
    message: "note created succesafully",
    note,
  });
});

module.exports = app;
