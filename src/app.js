const express = require("express");
const app = express();
const bookModel = require("./models/bookModel");

app.use(express.json());

app.post("/createBook", async (req, res) => {
  const { title, author, publishYear, price, description } = req.body;

  bookModel.create({
    title: title,
    author: author,
    publishYear: publishYear,
    price: price,
    description: description,
  });

  res.status(201).json({
    message: "created succsfully",
  });
});

app.get("/getBooks", async (req, res) => {
  const result = await bookModel.find();

  res.status(200).json(result);
});

app.patch("/updateBook/:id", async (req, res) => {
  const id = await req.params.id;

  const { title, author, publishYear, price, description } = await req.body;

  await bookModel.findOneAndUpdate(
    {
      _id: id,
    },
    {
      title: title,
      author: author,
      publishYear: publishYear,
      price: price,
      description: description,
    },
  );

  res.status(200).json({
    message: "updated succesfully",
  });
});

app.delete("/removeBook/:id", async (req, res) => {
  const id = await req.params.id;

  await bookModel.deleteOne({ _id: id });

  res.status(200).json({
    message : "book data deleted succesfully"
  })
});

module.exports = app;
