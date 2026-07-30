 import Todoitem from "./Todoitem"

    function Todolist({todos,gettodos})
    {
    
  return (
    <div>
   
   <h1 className="h1">Todo List</h1>
        { todos.length === 0 ?(<p className="error">No Todos Found</p>):
           ( todos.map((todo)=>(
                <Todoitem key={todo._id}
                  todo={todo}
                  gettodos={gettodos}
              
                />
            ))
       )}
    </div>
  )
}

export default Todolist