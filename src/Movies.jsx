import Movie from "./Movie";
import MovieSkeleton from "./MovieSkeleton";

const Movies = ({ movies }) => {
    if (!movies || movies.length === 0) {
        return (
            <>
                {Array(10).fill(0).map((_, i) => (
                    <MovieSkeleton key={i} />
                ))}
            </>
        );
    }

    return (
        <>
            {movies.map((movie) => (
                <Movie movie={movie} key={movie.id} />
            ))}
        </>
    );
};

export default Movies;
