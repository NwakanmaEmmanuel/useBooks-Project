import Search from "./Search"

function NavBar( {query, setQuery, books} ) {
  return (
    <div className="flex items-center justify-between bg-fuchsia-600 gap-2 p-6 rounded-lg text-amber-300">
        <div className="text-xl md:text-2xl font-bold ">📚 UseBooks</div>
        <Search query={query} setQuery={setQuery}/>
        <p className="text-[16px]  md:text-lg">
            Found <span className="font-bold">{books.length}</span> results
        </p>
    </div>
  )
}

export default NavBar