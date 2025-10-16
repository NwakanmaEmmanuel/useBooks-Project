import Book from "./Book"


export default function BookList( {books, onSelectBook}) {
  return (
    <ul className="p-2">
      {books?.map((book) => (
        <Book book={book} key={book.id} onSelectBook={onSelectBook} />
      ))}



      {/* <li className="flex flex-row p-3 h-[200px]">
        <img src={movies.imageLinks?.thumbnail} alt={movies.title} />  
          <p>{movies.title} </p>
          <p>{movies.authors}</p>
          
          <p></p>
      </li> */}
          

        
        
    </ul>
  )
}
