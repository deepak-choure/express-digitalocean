import express from "express";
import "dotenv/config";
import teaRouter from "./routes/teas.js";
const app = express();
const port = process.env.PORT || 3000;

//Middlewere
app.use(express.json());
//parse JSON bodies for incoming request body

//Routes
app.use("/teas", teaRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
