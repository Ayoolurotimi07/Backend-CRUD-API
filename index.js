const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js");
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello From Node API serve");
});

mongoose.connect(
    "mongodb+srv://mosesayoolurotimi:Ayoolurotimi07@nodeapi.t13yxuk.mongodb.net/?retryWrites=true&w=majority&appName=NODEAPI"
  )
  .then(() => {
    console.log("connected to the database");
    app.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("connection failed");
  });
