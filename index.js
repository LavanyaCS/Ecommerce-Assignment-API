const express = require("express");
require("dotenv").config();
const app = express();
app.use(express.json());
const port = process.env.port;
//User API
const userRoutes = require("./routes/UserRoutes");
app.use(userRoutes)
//Products API
const productRoutes = require("./routes/ProductRoutes");
app.use(productRoutes)

//App Listening
app.listen(port,() => {
    console.log(`Server is running on ${port}`)
})
