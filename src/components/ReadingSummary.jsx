const average = (arr) => 
    arr.reduce((acc, cur, i , arr) => acc + cur / arr.length, 0)



function ReadingSummary( {readingList} ) {

//     const avgRating = average(readingList.map((book) => (book.userRating)
//     .filter((rating) => rating !== undefined && rating !== null)

// ))

  const avgRating = average(
    readingList
      .map((book) => book.userRating)
      .filter((rating) => rating !== undefined && rating !== null)
  );
    const avgpageCount = average(readingList.map((book) => Number(book.pageCount)))

  return (
    <div className=" bg-blue-500  rounded-xl p-7">
        <h2 className="block font-bold text-xl">Books you read</h2>
        <div className="flex flex-col md:flex-row md:gap-4 text-xl">
            <p className="mx-[10px] my-2 md:my-[10px]  text-[16px] md:text-[20px]">
                <span>#️⃣</span>
                <span>{readingList.length} books</span>
            </p>
            <p  className="mx-[10px] my-2 md:my-[10px]  text-[16px] md:text-[20px]">
                <span>🌟</span>
                <span>{avgRating.toFixed(2)}</span>
            </p>
            <p  className="mx-[10px] my-2 md:my-[10px]  text-[16px] md:text-[20px]">
                <span>📙</span>
                <span>{Math.ceil(avgpageCount)} avg pages</span>
            </p>
        </div>
    </div>
  )
}

export default ReadingSummary