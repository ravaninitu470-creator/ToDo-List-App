const {todomodel} = require('../model')
// const { create } = require('../model/todo-model')

//get all todo list

exports.getalltodo = async(req,res)=>
{
    const todo=await todomodel.find()

    if(!todo || todo.length===0)
    {
      return res.status(404).json({

            success:false,
            message:"todo not found"
        })
    }

    return res.status(200).json({

            success:true,
            data:todo
})
}

// get todo by id

exports.gettodobyid=async(req,res)=>{

    const {id}=req.params

    const todo = await todomodel.findById(id)

    if(!todo)
    {
       return res.status(404).json({

            success:false,
            message:"todo not found"
        })
    }

    res.status(200).json({

        success:true,
        data:todo
    })
}

// create todo

exports.createtodo = async (req,res)=>
{
    const data=req.body

    if(!data || Object.keys(data).length===0)
    {
      return res.status(400).json({

            success:false,
            message:"please provide data to create todo list"
        })
    }

    await todomodel.create(data)

    const alltodo=await todomodel.find()

    res.status(201).json({

        success:true,
        message:"todo created successfully",
        data:alltodo
    })
}

//update todo

exports.updatetodobyid= async(req,res)=>
{
    const {id} = req.params

    const {data}= req.body

    if(!data || Object.keys(data).length===0)
    {
       return res.status(400).json({

            success:false,
            message:"please provide require data to update todo"
        })
    }

    const updatetodo= await todomodel.findByIdAndUpdate({_id:id},data,{new:true})

    if(!updatetodo)
    {
       return res.status(404).json({

            success:false,
            message:"todo not found"
        })
    }

    res.status(201).json({

        success:true,
        message:"todo updated successfully",
        data:updatetodo
    })
}

// delete todo

exports.deletetodobyid=async(req,res)=>
{
    const {id} = req.params

    const todo = await todomodel.findById(id)

    if(!todo)
    {
       return res.status(404).json({

            success:false,
            message:`todo not found id: ${id}`
        })
    }

    await todomodel.findByIdAndDelete(id)

    res.status(201).json({

        success:true,
        message:"todo delete successfully"
    })
}