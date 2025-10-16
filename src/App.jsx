import NavBar from './components/NavBar'
import Main from './components/Main'
import { useState } from 'react'
import Box from './components/Box'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import BookList from './components/BookList'
import BookDetails from './components/BookDetails'
import ReadingList from './components/ReadingList'
import Book from './components/Book'
import ReadingSummary from './components/ReadingSummary'
import useBooks from './components/useBooks'
import useLocalStorage from './components/useLocalStorage'






function App() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [readingList, setReadingList] = useLocalStorage([], "readingList")
  const {books, isLoading, error} = useBooks(query)

  function handleSelectBook(id){
    setSelectedId((selectedId) => (id === selectedId ? null : id))
  }

  function handleAddToReading(book){
    setReadingList((readingList) => [...readingList, book])
  }

  function handleCloseMovie() {
    setSelectedId(null)
  }

  function handleDeleteBook(id) {
    setReadingList((readingList) => readingList.filter((book) => book.id != id))
  }

  function handleRateBook(id, rating) {
    setReadingList((prev) => 
      prev.map((book) => 
        book.id === id ? {...book, userRating: rating} : book
      )
    )
  }




  return (
    <div className='bg-[#212529] text-white h-screen p-[20px]'>
      <NavBar query={query} setQuery={setQuery} books={books}/>
      <Main>

        <Box>



          {isLoading && <Loader/>}
          {/* {!isLoading && !error && selectedId && (
            <BookDetails selectedId={selectedId}/>
          )}
          {!isLoading && !error && (
            <BookList movies={movies} onSelectMovie={handleSelectMovie}  />
          )} */}

          {!isLoading && !error && (
            selectedId 
              ? <BookDetails readingList={readingList} onCloseMovie={handleCloseMovie} onAddReadingList={handleAddToReading} selectedId={selectedId}/> 
              : <BookList books={books} onSelectBook={handleSelectBook} />
          )}
          
         
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          <ReadingSummary readingList={readingList} />
         <ReadingList onAddReadingList={handleAddToReading} selectedId={selectedId} onDeleteBook={handleDeleteBook} readingList={readingList} onRateBook={handleRateBook}/>
        </Box>


      </Main>
    </div>
  )
}

export default App
