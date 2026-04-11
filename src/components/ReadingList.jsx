import { useState } from "react"
import StarRating from "./StarRating"

export default function ReadingList( {readingList, onDeleteBook, onRateBook } ) {

  const [ratings, setRating] = useState({});

  function handleSetRating(bookId, rating) {
    setRating((prev) => ({...prev, [bookId]: rating }))
  }
  // const isRated = readingList.map((m) => m.id).includes(selectedId)
  // const watchedUserRating = readingList.find((m) => m.id === selectedId)
  // ?.userRating

  


 

  return (
    <div className="p-3.5  ">
      {readingList.length === 0 ? <p>No books yet</p> : (
        <>
          <h3 className="text-[22px] font-bold mb-[9px]">Reading List</h3>
          <ul>
            {readingList.map((book) => (
            <li className="flex md:flex-row flex-col  gap-[23px] bg-orange-800 relative mb-[10px] p-3.5 rounded-[15px]" key={book.id}>
              <img  className="h-[97px] object-cover " src={book.image} alt="" />
              <div className="mt-[12px]">
                <p className=" font-bold text-[17px]">{book.title}</p>
                <p className=" flex text-[14px]">{book.authors}</p>
                <p className="text-[13px]">{book.publishedDate}</p>
                <div className="flex gap-3">
                    {book.userRating ? (
                      // If this book already has a rating
                      <p>
                        You rated this book {book.userRating} <span>⭐️</span>
                      </p>
                    ) : (
                      // If not rated yet, show star rating and button
                      <>
                        <StarRating
                          maxRating={10}
                          size={23}
                          onSetRating={(rating) => handleSetRating(book.id, rating)}
                        />
                        {ratings[book.id] > 0 && (
                          <button
                            className="p-2 cursor-pointer px-[30px] rounded-[13px] bg-red-700"
                            onClick={() => onRateBook(book.id, ratings[book.id])}
                          >
                            Rate
                          </button>
                        )}
                      </>
                      )}
                </div>

              </div>
              <button onClick={() => onDeleteBook(book.id)} className="absolute top-9 right-2 cursor-pointer bg-orange-400 p-0.5 rounded-full ">❌</button>
              
            </li>
            ))}
          </ul>
          
        </>
      )}
      

    </div>
  )
}
