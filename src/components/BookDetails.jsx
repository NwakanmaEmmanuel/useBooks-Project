import { useEffect } from "react";
import { useState } from "react";
import Loader from "./Loader";

function BookDetails({selectedId,readingList, onCloseMovie, onAddReadingList}) {

    const [book, setBook] = useState({})
    const [isLoading, setIsLoading] = useState(false)


    // if (!selectedId) return null;


    //Fetch details
    useEffect(() => {

            if (!selectedId) return;


        async function getBooks() {
            setIsLoading(true)
            const res = await fetch(`https://www.googleapis.com/books/v1/volumes/${selectedId}`)
            const data = await res.json();
            setBook(data.volumeInfo)
            setIsLoading(false)
            console.log(data)

        }
        getBooks()
    },[selectedId]
)

    const { title, authors,categories, description,pageCount, imageLinks, publishedDate } = book

    function handleAdd(){
      onAddReadingList({
      id: selectedId,  // unique Google Book ID
      title,
      authors,
      image: imageLinks?.thumbnail,
      publishedDate,
      pageCount,
  })
  
    }

    function closeMovie() {
      onCloseMovie()
    }


    // Update tab title
     useEffect(() => {
    if (!title) return;
    document.title = `Book | ${title}`;

    return () => {
      document.title = "useBooks";
    };
     }, [title]);

       if (isLoading) return <Loader />;


       function cleanDescription(html) {
    if (!html) return "";
    return html
      .replace(/<p><p>/g, "<p>")
      .replace(/<\/p><\/p>/g, "</p>")
      .replace(/<p>\s*<\/p>/g, "");
  }

  const isInReadingList = readingList.map((b) => b.id).includes(selectedId)




  return (
    <div className=" flex flex-col pt-4 bg-[#225065] items-center p-2 md:p-0  relative" >
      <button onClick={closeMovie} className="cursor-pointer p-3 text-3xl rounded-[30em] fixed left-5 md:left-[10em] top-[5em]  bg-amber-400">&larr;</button>
      <img className="w-[17rem] border-6 mb-5  border-yellow-300 rounded-2xl " src={imageLinks?.thumbnail} alt={`Poster of ${title}`} />
      <p className=" text-[#ffb600] font-bold mb-[13px] text-[19px] md:text-[24px] italic ">{title}</p>
      <p className="text-14px md:text-lg font-medium "> {authors} </p>
      <p className="text-[15px] md:text-[17px] font-semibold">{publishedDate}</p>

      {isInReadingList ? (
        <button className="bg-[#ffffef] text-gray-500  text-sm italic hover:bg-blue-700 px-4 md:px-[80px] text-[13px] md:text-[17px] font-bold mt-4 py-[7px] rounded-2xl " disabled>
          Already in Reading List
        </button>
      ) : (
      <button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 px-5 md:px-[80px] text-[13px] md:text-[17px] font-bold mt-4 py-[7px] rounded-2xl cursor-pointer ">+ Add to Reading List</button>

      )}

          {/* <p className="text-sm italic mb-[20px]">{description}</p> */}
      <div className="p-[23px] ">
          {description ? (
          <div
              className="text-gray-200 text-sm italic mb-[20px] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: cleanDescription(description) }}
            />
            ) : (
              <p className="text-gray-400 text-[13px] md:text-[16px] italic">No description available.</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2 px-[23px] pb-[23px]">
            {categories?.length > 0 ? (
              categories.map((cat) => (
                <span
                  key={cat}
                  className="bg-[#343a40] text-[#f177ff] px-3 py-1 text-[13px] rounded-full md:text-sm font-medium border border-gray-600"
                >
                  {cat}
                </span>
              ))
            ) : (
              <p className="text-gray-400">No categories available</p>
            )}
          </div>

                   

     

    </div>
  )
}

export default BookDetails