

function Searchbar ({search,setsearch}) {

  return (
    <div>
        <input type="text" placeholder="search todo..." value={search} 
        onChange={(e)=>setsearch(e.target.value)} className="search"/>
    </div>
  )
}

export default Searchbar