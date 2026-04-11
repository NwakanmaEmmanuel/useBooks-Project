

export default function Book({book, onSelectBook}) {
  return (
    <li onClick={() => onSelectBook(book.id)} className="flex md:flex md:flex-row flex-col md:gap-[42px] mb-1 md:mb-[15px] p-[15px] border-2 border-b-white-50 cursor-pointer ">
        
        
        <img className="w-full md:w-[70px]" src={book.volumeInfo.imageLinks?.thumbnail} alt="" />
        <div className="flex flex-col gap-2 md:gap-4  ">
            <p className="text-[17px] md:text-[20px] font-bold" >{book.volumeInfo.title}</p>
            <p>{book.volumeInfo.authors}</p>
        </div>
        
    </li>
  )
}
