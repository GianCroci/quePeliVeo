import { useEffect, useState } from "react";
import { popularMovies } from "../services/popularMovies"
import { Movies } from "./Movies";

export function PopularMovies(){

    const [popMovies, setPopMovies] = useState<any>(null);

    useEffect(()=>{
        popularMovies({setPopMovies})
},[])

    return(
        <Movies movies={popMovies}/>
    )
}