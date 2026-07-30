import axios from "axios"

const API="http://localhost:4000/api/todos"


function Todoitem ({todo,gettodos})  {


  const updatetodo=async()=>{

    try{

      await axios.put(`${API}/${todo._id}`,{
         
        data:{
          ...todo,
        status:todo.status==="pending"?"completed":"pending",
        }
      })
      gettodos()
    }

    catch(error)
    {
      console.log(error)
    }
  }

 const deletetodo=async ()=>{

try{

  await axios.delete(`${API}/${todo._id}`)
  gettodos()
}

catch(error)
{
  console.log(error)
}

 }
  return (
    <div className="todo-item">

      <div className="todo-content">
       <h3><b>Title:</b>{todo.title}</h3> 

      <p><b>Description:</b>{todo.description}</p>
 
        <p><b>Status:</b>{todo.status}</p>
    <p><b>Date:</b> {new Date(todo.date).toLocaleDateString()}</p>
    </div>
     <div className="btn">
      <button onClick={updatetodo}>change status</button>
       <button onClick={deletetodo}>Delete</button>
       </div>
       
</div>
  
    
  )
}

export default Todoitem