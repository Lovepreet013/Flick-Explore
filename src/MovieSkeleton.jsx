const MovieSkeleton = () => {
    return (
      <div className="rounded-sm overflow-hidden bg-[#1b263b] h-[500px] animate-pulse">
        
        {/* Poster */}
        <div className="h-[300px] bg-[#243447]"></div>
  
        {/* Content */}
        <div className="p-2">
  
          {/* Title */}
          <div className="h-4 bg-[#243447] rounded w-3/4 mt-2"></div>
  
          {/* Overview lines */}
          <div className="h-3 bg-[#243447] rounded w-full mt-3"></div>
          <div className="h-3 bg-[#243447] rounded w-5/6 mt-2"></div>
          <div className="h-3 bg-[#243447] rounded w-4/6 mt-2"></div>
  
          {/* Rating bubble */}
          <div className="absolute bottom-2 left-2 h-4 w-12 bg-[#243447] rounded"></div>
  
          {/* Release Year */}
          <div className="absolute bottom-2 right-2 h-4 w-10 bg-[#243447] rounded-full"></div>
  
        </div>
      </div>
    );
  };
  
  export default MovieSkeleton;
  