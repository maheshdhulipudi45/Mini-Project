// const express=require('express')
// const mongoose=require('mongoose')
// const cors=require('cors')
// require("dotenv").config()

// const app=express()
// app.use(express.json())
// app.use(cors())


// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("DB Connected"))
// .catch((error)=>{
//     console.error("error",error)
// })

// app.listen(process.env.PORT,()=>{
//     console.log("Server Running")
// })



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((error) => console.error("Mongo Error:", error));

const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server Running on port", process.env.PORT);
});
