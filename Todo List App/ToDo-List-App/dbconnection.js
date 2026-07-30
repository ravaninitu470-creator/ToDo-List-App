const { parse } = require('dotenv')
const mongoose=require('mongoose')

function dbConnection()
{

    
     const DB_URL=process.env.MONGO_URI

     mongoose.connect(DB_URL)

//       {
//          useNewUrlParse:true,
//          useUnifiedTopology:true
//  })

const db=mongoose.connection

db.once("open",function()
{
    console.log("DB connected")
})
}

module.exports=dbConnection

