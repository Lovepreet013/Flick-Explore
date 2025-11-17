const MovieDetailSkeleton = () => {
    return (
      <div className="relative animate-pulse">
        {/* BACKDROP */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-[#1b263b]">
          <div className="absolute inset-0 bg-linear-to-b from-black/70 to-[#0d1b2a]" />
        </div>
  
        <div className="max-w-[1100px] mx-auto relative z-10 pt-40">
          <div className="flex gap-10">
            
            {/* POSTER SKELETON */}
            <div className="w-[300px] h-[450px] bg-[#1e2d47] rounded-md" />
  
            {/* RIGHT SECTION */}
            <div className="flex-1 space-y-4">
              
              {/* TITLE */}
              <div className="h-10 w-3/4 bg-[#1e2d47] rounded-md" />
  
              {/* TAGLINE */}
              <div className="h-4 w-1/2 bg-[#1e2d47] rounded-md" />
  
              {/* META INFO */}
              <div className="flex gap-5 mt-5">
                <div className="h-4 w-16 bg-[#1e2d47] rounded-md" />
                <div className="h-4 w-24 bg-[#1e2d47] rounded-md" />
                <div className="h-4 w-32 bg-[#1e2d47] rounded-md" />
                <div className="h-4 w-20 bg-[#1e2d47] rounded-md" />
              </div>
  
              {/* GENRES */}
              <div className="mt-6">
                <div className="h-4 w-20 bg-[#1e2d47] rounded-md mb-2" />
                <div className="flex space-x-3">
                  <div className="h-6 w-16 bg-[#1e2d47] rounded-full" />
                  <div className="h-6 w-16 bg-[#1e2d47] rounded-full" />
                  <div className="h-6 w-20 bg-[#1e2d47] rounded-full" />
                </div>
              </div>
  
              {/* OVERVIEW */}
              <div className="space-y-2 mt-6">
                <div className="h-4 bg-[#1e2d47] w-full rounded-md" />
                <div className="h-4 bg-[#1e2d47] w-5/6 rounded-md" />
                <div className="h-4 bg-[#1e2d47] w-4/6 rounded-md" />
              </div>
            </div>
          </div>
        </div>
  
        {/* DIVIDER */}
        <div className="max-w-[1100px] mx-auto h-px bg-white/10 my-10"></div>
  
        {/* CAST SECTION */}
        <div className="max-w-[1100px] mx-auto mt-10">
          <div className="h-6 w-40 bg-[#1e2d47] mb-6 rounded-md" />
  
          <div className="flex space-x-6 overflow-x-auto pb-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="min-w-44 bg-[#1b263b] rounded-lg border border-[#293447]">
                <div className="h-[225px] w-full bg-[#1e2d47]" />
                <div className="p-3 space-y-2">
                  <div className="h-4 w-3/4 bg-[#1e2d47] rounded-md" />
                  <div className="h-3 w-1/2 bg-[#1e2d47] rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default MovieDetailSkeleton;
  