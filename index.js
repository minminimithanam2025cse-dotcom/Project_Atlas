const express= require('express')
const mongoose= require('mongoose')
require('dotenv').config()

let app = express()

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch((err)=>{
    console.log(err)})

app.listen(process.env.port || 5000,()=>{
    console.log("Server is running on port 5000")
})