
// const { timestamps } = require('mongodb')
const mongoose=require('mongoose')


const schema=mongoose.Schema

const todoschema=new schema({

    title:{

        type:String,
        required:true
    },

     description:{

        type:String,
        required:true
    },

     status:{

        type:String,
       enum:["pending","completed"],
       default:"pending"
    },

     date:{

        type:Date,
      default:Date.now
    },
},
 {timestamps:true}
)

module.exports=mongoose.model("todo",todoschema)