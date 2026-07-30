
import "./App.css"
import axios from "axios"
import { useEffect, useState } from "react"
import Navbar from "./component/Navbar"
import Todoforms from "./component/Todoforms"
import Todolist from "./component/Todolist"
import Searchbar from "./component/Searchbar"



const API="http://localhost:4000/api/todos"

function App() {

  const [todos,settodos] = useState([])
  const [loading,setloading] = useState(true)
  const [error,seterror] = useState("")


  const [search,setsearch]=useState("")
  

  

  const gettodos= async()=>{
 
   setloading(true)
   seterror("")

try{

const response=await axios.get(API)

settodos(response.data.data)

}

catch(error)
{
  console.log(error)
  seterror("failed to fetch task")
}

finally{

  setloading(false)
}
  }

  
  useEffect(()=>{

    gettodos()
    
  },[])

  const filtertodos= todos.filter((todo)=>
  
    todo.title.toLowerCase().includes(search.toLowerCase())
  )

  if(loading)
  {
    return <h2>Loading...</h2>
  }

  if(error)
  {
    return <h2>{error}</h2>
  }
 
  return (
    <>
      <Navbar/>
      <Searchbar search={search} setsearch={setsearch}/>
       <Todoforms gettodos={gettodos} />

      
       <Todolist todos={filtertodos} gettodos={gettodos}/>
      
       <h1 className="task">Total Task:{filtertodos.length}</h1>
    </>
  )
}

export default App
