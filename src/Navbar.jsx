import { LogIn, LogOut, Search } from "lucide-react";
import { Link } from "react-router";
import { searchMovies } from "./movieFunctions";

const Navbar = ({setMovies}) => {
    const isSession = localStorage.getItem("tmdb_session_id") ? true : false;
    const TMDB_ACCESS_TOKEN = import.meta.env.VITE_API_READ_ACCESS_TOKEN;

    //step 1- start login flow
    const loginToTMDB = async () => {
        console.log("Starting")
        const req = await fetch("https://api.themoviedb.org/3/authentication/token/new", {
        method : "GET",
        headers : {
            accept : "application/json",
            Authorization : `Bearer ${TMDB_ACCESS_TOKEN}`
        }
        });

        const data = await req.json();
        const token = data.request_token;

        // Redirect user to TMDB approval page
        window.location.href =
        `https://www.themoviedb.org/authenticate/${token}?redirect_to=${window.location.origin}/auth`;
    };

    
  const handleSearch = async (searchTerm) => {
    if (searchTerm.trim() === "") {
        // Show all movies if search is empty
        return;
    }
    const results = await searchMovies(searchTerm);
    setMovies(results);
    };

    const onSearch = (formData) => {
        const query = formData.get("search");
        handleSearch(query);
    };

    return(
        <nav className="bg-[#1b263b]/50 backdrop-blur-md border-b border-b-[#293a4c] sticky top-0 px-2 z-50">
            <div className="max-w-[1100px] mx-auto flex items-center justify-between py-5">
            <Link to="/">
                <h1 className="font-bold text-xl">Flick Explore</h1>
            </Link>
            <div className="flex items-center gap-4">
                <div className="flex items-center relative">
                    <form action={onSearch}>
                        <input 
                            name="search"
                            className="outline-none border border-[#293a4c] bg-[#0d1b2a] pl-3 pr-10 py-2 rounded-sm placeholder:text-[#415a77]" 
                            placeholder="Search Movies..."
                        />

                        <button
                            type="submit" 
                            className="absolute bottom-3 right-2 bg-[#0d1b2a] px-1 cursor-pointer" 
                        >
                            <Search size={20}/>
                        </button>
                    </form>
                </div>
                <button
                onClick={loginToTMDB} 
                className="bg-[#0d1b2a] py-2 px-3 rounded-sm flex items-center gap-3 cursor-pointer hover:bg-[#415a77]"
                >
                <span>
                    {isSession ? <LogOut size={20}/> : <LogIn size={20}/>}</span>
                    {isSession ? "Logout" : "Login"}
                </button>
            </div>
            </div>
        </nav>
    )
}

export default Navbar;