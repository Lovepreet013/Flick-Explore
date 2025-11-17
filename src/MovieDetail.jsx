import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchCredits, fetchDetails } from "./movieFunctions";
import Navbar from "./Navbar";
import { CalendarDays, Clock, Star } from "lucide-react";
import MovieDetailSkeleton from "./MovieDetailSkeleton";

const MovieDetail = () => {

    const params = useParams()

    const [movie, setMovie] = useState(null);
    const [movieCredits, setMovieCredits] = useState(null);

    const fetchMovieDetails = async () => {
        const movie = await fetchDetails(params.id);
        console.log(movie);
        setMovie(movie);
    }

    const fetchMovieCredits = async () => {
        const credits = await fetchCredits(params.id);
        console.log(credits);
        setMovieCredits(credits);
    };
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchMovieDetails();
        fetchMovieCredits();
        
    }, []);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
    };

    const formatRuntime = (mins) => {
        const hours = Math.floor(mins / 60);
        const minutes = mins % 60;
        return `${hours}h ${minutes}m`;
    };

    return(
        <div className="text-[#e0e1dd] bg-[#0d1b2a] min-h-screen">
            <div className="sticky top-0 z-50">
                <Navbar/>
            </div>

            {!movie || !movieCredits ? (
                <MovieDetailSkeleton />
            ) : (
                <div className="relative">
                    <div className="absolute top-0 left-0 w-full h-[500px] overflow-hidden">
                        <img
                            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/60 to-[#0d1b2a]"></div>
                    </div>

                    <div className="max-w-[1100px] mx-auto relative z-10 pt-40">
                        <div className="flex gap-10">
                            <div className="w-[300px] rounded-sm overflow-hidden flex-4/12">
                                <img 
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                                    alt={movie.title} 
                                    className="hover:scale-110 duration-200"
                                />
                            </div>

                            <div className="flex-8/12">
                                <div className="flex flex-col">
                                    <h1 className="text-5xl">{movie.title}</h1>
                                    {movie.tagline && <p className="italic mt-2 mb-4">{`"${movie.tagline}"`}</p>}

                                    <div className={`flex items-center text-[12px] ${movie.tagline ? "" : "mt-5"}`}>
                                        <p className="flex items-center text-[15px] gap-1 text-[#eace31]">
                                            <Star color="#eace31" fill="#eace31" size={20}/> 
                                            {(movie.vote_average).toFixed(1)}
                                        </p>
                                        <p className=" ml-2 text-gray-400">{`(${movie.vote_count})votes`}</p>

                                        <p className="text-gray-400 flex items-center mx-5"><span className="mx-1"><CalendarDays size={20}/></span>{formatDate(movie.release_date)}</p>

                                        <p className="text-gray-400 flex items-center"><span className="mx-1"><Clock size={20}/></span>{formatRuntime(movie.runtime)}</p>
                                    </div>

                                    <div className="flex flex-col my-4">
                                        <h3 className="text-[12px] font-light uppercase">Genre</h3>
                                        <div className="flex text-[12px] space-x-5 mt-2">
                                            {movie.genres.map((genre) => (
                                                <p key={genre.id} className="bg-[#21456c] px-2 py-1 rounded-full border border-[#202c46] text-[11px]">{genre.name}</p>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="">
                                        <h3>Overview</h3>
                                        <p className="text-[15px] mt-2 text-gray-400">{movie.overview}</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="max-w-[1100px] mx-auto h-px bg-white/20 my-15"></div>

                    {movieCredits && 
                        <div className="max-w-[1100px] mx-auto mt-10">
                            <h1 className="text-2xl font-semibold">Top Billed Cast</h1>

                            <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-600 mt-10">
                                {movieCredits.cast.slice(0, 12).map((cast) => (
                                    <div 
                                        key={cast.cast_id}
                                        className="min-w-44 bg-[#1b263b] rounded-lg shadow-lg overflow-hidden border border-[#293447]"
                                    >
                                        <img 
                                            src={`https://image.tmdb.org/t/p/w500${cast.profile_path}`}  
                                            alt={cast.name}
                                            className="w-full h-[225px] object-cover"
                                        />

                                        <div className="p-3">
                                            <p className="font-medium text-[14px]">{cast.name}</p>
                                            <p className="text-[12px] text-gray-400 mt-1">{cast.character}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    }
                </div>
            )}


        </div>
    )
};

export default MovieDetail;