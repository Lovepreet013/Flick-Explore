const TMDB_ACCESS_TOKEN = import.meta.env.VITE_API_READ_ACCESS_TOKEN;

export const fetchMovies = async () => {
    const req = await fetch("https://api.themoviedb.org/3/movie/popular?language=en-US&page=1", {
      method : "GET",
      headers : {
        accept : "application/json",
        Authorization : `Bearer ${TMDB_ACCESS_TOKEN}` 
      }
    });
    const response = await req.json();
    return response.results;

};

export const fetchDetails = async (movie_id) => {
    const req = await fetch(`https://api.themoviedb.org/3/movie/${movie_id}`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`
        }
    });
    const details = await req.json();

    return details;
};

export const fetchCredits = async (movie_id) => {
    const req = await fetch(`https://api.themoviedb.org/3/movie/${movie_id}/credits`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`
        }
    })

    const credits = await req.json();

    return credits;
}
export const fetchMovieWithGenre = async (genre_id) => {
    const req = await fetch(
        `https://api.themoviedb.org/3/discover/movie?with_genres=${genre_id}`,
        {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`
            }
        }
    );

    const movies = await req.json();
    return movies;
};

export const searchMovies = async (query) => {
    const req = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`,
        {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`
            }
        }
    );

    const movies = await req.json();
    return movies.results;
};