//Handle TMDB redirect + create session

import { useEffect } from "react";
import { useNavigate } from "react-router";

const TMDB_ACCESS_TOKEN = import.meta.env.VITE_API_READ_ACCESS_TOKEN;

const Auth = () => {

    const navigate = useNavigate()

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("request_token");
        const approved = params.get("approved");

        if(token && approved === "true"){
            createSession(token);
        };
    }, []);

    const createSession = async (token) => {
        const res = await fetch("https://api.themoviedb.org/3/authentication/session/new", {
            method : "POST",
            headers : {
                accept : "application/json",
                'content-type' : "application/json",
                Authorization : `Bearer ${TMDB_ACCESS_TOKEN}`
            },
            body : JSON.stringify({request_token : token})
        })

        const data = await res.json();

        if(data.session_id){
            localStorage.setItem("tmdb_session_id", data.session_id)
        }

        //navigate to homepage
        navigate("/")
    };

    return(
        <div className="text-white p-10 flex items-center justify-center">
            Logging you in...
        </div>
    )
};

export default Auth;