
import { useState, useEffect } from "react";

export default function useBooks(query) {

  

  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")




  
  useEffect(
    function() {

      const controller = new AbortController();

      async function fetchBooks() {

        try{
          setIsLoading(true)
          setError("")
          
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${query}`,
          { signal: controller.signal }
        )

        if (!res.ok)
          throw new Error("Something went wrong with fetching Books")

        const data = await res.json()
        if (!data.items)
          throw new Error('Book not found')
        
          setBooks(data.items)
          // console.log(books)
          setError("")

        } catch (err){
            if (err.name !== "AbortError") {
              setError(err.message)
            }
        } finally {
          setIsLoading(false)
        }
      }
      if (query.length < 3) {
        setBooks([])
        setError('')
        return;
      }

      fetchBooks();

      return function () {
        controller.abort();
      };

    },[query]
  )



  return { books, isLoading, error}
    
  
}

