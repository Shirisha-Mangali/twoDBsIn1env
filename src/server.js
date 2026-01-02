const express = require("express");
require("dotenv").config();

const usersRoutes = require("./routes/users.routes");
const postsRoutes = require("./routes/posts.routes");
const productsRoutes = require("./routes/products.routes");
const ordersRoutes = require("./routes/orders.routes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ok");
  
});


app.use("/users", usersRoutes);
app.use("/posts", postsRoutes);
app.use("/products", productsRoutes);
app.use("/orders", ordersRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
