const express=require('express')
const mongoose= require('mongoose')

const dotenv=require('dotenv')
const cors = require("cors")

const dbConnection=require('./dbConnection.js')

const todoRouter=require('./routes/todo.js')

dotenv.config()

const server=express()

dbConnection()



server.use(cors())

server.use(express.json())

server.use("/api/todos",todoRouter)

//PORT num
const PORT=process.env.PORT || 4000

//connect to db
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    server.listen(PORT,()=>{
    console.log(`server is up and listening on port:${PORT} & connected to db`)
})
})
.catch((error)=>{console.log(error)})






