
function Search( {query, setQuery} ) {




    
  return (
    <div>
        <input className="outline-0 p-3 rounded-lg w-full md:w-[25rem] text-lg h-[44px]  bg-fuchsia-400" 
        type="text"
        placeholder="Search books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}

        />
    </div>
  )
}

export default Search