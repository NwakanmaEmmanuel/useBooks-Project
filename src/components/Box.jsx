function Box( {children} ) {
  return (
    <div className="w-full md:w-[500px]  rounded-2xl h-[550px] md:h-[600px] bg-[#9c30ff]  overflow-y-scroll no-scrollbar" >
      {children}
    </div>
  )
}

export default Box