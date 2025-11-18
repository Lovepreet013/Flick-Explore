import { Star } from "lucide-react";
import { Link } from "react-router";

const Movie = ({movie}) => {
    return(
        <>
            <Link to={`/${movie.id}`}>
            <div
                className="rounded-sm overflow-hidden bg-[#1b263b] cursor-pointer group relative h-[500px]"
            >
                <div className="h-[300px] overflow-hidden">
                    <img 
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                    alt={movie.title} 
                    className="w-[300px] h-full object-cover group-hover:scale-110 duration-200 transition-transform"
                    />
                </div>
    
                <div className="p-2">
                    <h3 className="text-[13px]">{movie.title}</h3>
                    <p className="text-[12px] text-[#4e729a] my-2 line-clamp-3">
                    {movie.overview}
                    </p>
    
                    <div className="flex">
                    <p className="flex items-center text-[12px] gap-1 text-[#eace31] absolute bottom-2">
                        <Star color="#eace31" fill="#eace31" size={20}/> 
                        {(movie.vote_average).toFixed(1)}
                    </p>
    
                    <p className="absolute right-2 bottom-1 text-[10px] bg-[#0d1b2a] px-2 py-1 rounded-full border border-[#293245]">{movie.release_date?.split("-")[0] || "N/A"}</p>
                    </div>
                </div>
            </div>
            </Link>
        </>
    )
};

export default Movie;