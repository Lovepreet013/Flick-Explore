import { useEffect, useState } from "react";
import Movies from "./Movies";
import Navbar from "./Navbar";
import { fetchMovieWithGenre, fetchMovies, searchMovies } from "./movieFunctions";

function App(){
  const [movies, setMovies] = useState([]);

  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedSort, setSelectedSort] = useState("");

  const getMovies = async () => {
    const movies = await fetchMovies();
    setMovies(movies);
  };

  const getMoviesWithGenre = async (genreId) => {
    setSelectedGenre(genreId);
    const movies = await fetchMovieWithGenre(genreId);
    setMovies(movies.results); // Also need to access .results
    console.log(movies);
  }

  const handleSearch = async (searchTerm) => {
    if (searchTerm.trim() === "") {
        getMovies(); // Show all movies if search is empty
        return;
    }
    const results = await searchMovies(searchTerm);
    setMovies(results);
  };

  useEffect(() => {
    getMovies();
  }, []);

  const GENRES = [
    { id : "", name : "Select"},
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
    { id: 16, name: "Animation" },
    { id: 35, name: "Comedy" },
    { id: 80, name: "Crime" },
    { id: 99, name: "Documentary" },
    { id: 18, name: "Drama" },
    { id: 10751, name: "Family" },
    { id: 14, name: "Fantasy" },
    { id: 36, name: "History" },
    { id: 27, name: "Horror" },
    { id: 10402, name: "Music" },
    { id: 9648, name: "Mystery" },
    { id: 10749, name: "Romance" },
    { id: 878, name: "Science Fiction" },
    { id: 53, name: "Thriller" },
    { id: 10752, name: "War" },
    { id: 37, name: "Western" }
  ];

  const SORT_BY = [
    { value: "", label: "Select" },
    { value: "popularity.desc", label: "Most Popular" },
    { value: "popularity.asc", label: "Least Popular" },
  
    { value: "release_date.desc", label: "Newest First" },
    { value: "release_date.asc", label: "Oldest First" },
  
    { value: "vote_average.desc", label: "Highest Rated" },
    { value: "vote_average.asc", label: "Lowest Rated" },
  
    { value: "vote_count.desc", label: "Most Voted" },
    { value: "vote_count.asc", label: "Least Voted" }
  ];

  return(
    <div className="text-[#e0e1dd] relative">
      <Navbar handleSearch={handleSearch} setMovies={setMovies}/>

      <section className="flex flex-col my-10 max-w-[1100px] mx-auto text-center">

        <h1 className="text-3xl">Discover Movies</h1>
        <p className="text-[#415a77] my-3 text-sm">
          Browse through a vast collection of movies.
        </p>

        <div className="flex justify-center gap-4 w-full bg-[#1b263b] text-start py-7 rounded-sm my-1">

          {/* Genre select */}
          <div>
            <p className="text-sm font-light my-1">Genre</p>

            <select 
              name="genre"
              className="px-4 py-2 border border-[#293a4c] bg-[#0d1b2a] rounded-sm text-[15px]"
              value={selectedGenre}
              onChange={(e) => getMoviesWithGenre(e.target.value)}
            >
              {GENRES.map(g => (
                <option key={g.id} value={g.id} className="text-[15px] bg-[#293a4c]">
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort select */}
          <div>
            <p className="text-sm font-light my-1">Sort by</p>

            <select 
              name="sortBy"
              className="px-4 py-2 border border-[#293a4c] bg-[#0d1b2a] rounded-sm text-[15px]"
              value={selectedSort}
              onChange={(e) => {setSelectedSort(e.target.value)}}
            >
              {SORT_BY.map(s => (
                <option key={s.value} value={s.value} className="text-[15px] bg-[#293a4c]">
                  {s.label}
                </option>
              ))}
            </select>
          </div>

        </div>

      </section>

      <main className="max-w-[1100px] mx-auto my-5 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        <Movies movies={movies}/>
      </main>

    </div>
  );
}

export default App;
