

export default function Book({book, onSelectBook}) {
  return (
    <li onClick={() => onSelectBook(book.id)} className="flex gap-[42px] mb-[15px] p-[20px] border-2 border-b-white-50 cursor-pointer ">
        
        
        <img className="w-[70px]" src={book.volumeInfo.imageLinks?.thumbnail} alt="" />
        <div className="flex flex-col gap-4 mx-[17px] my-[13px]">
            <p className="text-[20px] font-bold" >{book.volumeInfo.title}</p>
            <p>{book.volumeInfo.authors}</p>
        </div>
        
    </li>
  )
}
