import {useState} from 'react'
import axios from "axios"

const API="http://localhost:4000/api/todos"

const Todoforms = ({gettodos}) => {

     const [title,settitle]= useState('')
const [description,setdescription]= useState('')

const submithandler= async(e)=>{

    e.preventDefault()

    if(!title || !description)
    {
        alert("please fill all field")
        return
    }

    try{

        await axios.post(API,{

            title,
            description,
            status:"pending",
             date:new Date()
           
        })

        settitle("")
        setdescription("")

        gettodos()
    }

    catch(error)
    {
        console.log(error)
        alert("Error adding task")
    }
}

  return (

    <div className='todo'>

        <h1>Todo Form</h1>
     <form className='todoform' onSubmit={submithandler}>
        
        Title: 
        <input type='text' name="title" value={title} onChange={(e)=>settitle(e.target.value)} placeholder='Enter Task'/><br/><br/>

        Description:
        <textarea name='description' value={description} onChange={(e)=>setdescription(e.target.value)} placeholder='Enter Description'/><br/><br/>
        <button>Add Task</button>

</form>
</div>

    
  )
}

export default Todoforms