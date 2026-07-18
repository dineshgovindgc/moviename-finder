import React, { useEffect, useState } from "react";
import Search from "./components/search";
import Spinner from "./components/Spinner";
import Moviecard from "./components/Moviecard";
import {useDebounce} from 'react-use';
import { getTrendingMovies, updatesearchcount } from "./appwrite";

const API_BASE_URL='https://api.themoviedb.org/3';
const API_KEY=import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS={
  method :'GET',
  headers :{
    accept:'application/json',
    Authorization : `Bearer ${API_KEY}`
  }
}
const App =() =>{
  const [searchterm, setsearchterm]=useState('');
  const [errormsg, seterrormsg]=useState('');
  const [movielist, setmovielist]=useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setloading]=useState(false);
  const [debounce, setdebounce]=useState('');

  useDebounce (()=>setdebounce(searchterm), 500, [searchterm]);

  const fetchmovies = async(query='') =>{
    setloading(true)
    seterrormsg('')
    try{
      const endpoint= query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`:`${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response=await fetch(endpoint, API_OPTIONS);
      
      
      if (!response.ok){
        throw new Error("Failed to fetch movies");
      }
      const data=await response.json();
      console.log(data);
      if (data.response==='False'){
        seterrormsg(data.Error || "Failed to fetch movies");
        setmovielist([]);
        return;
      }
      setmovielist(data.results||[]);

      if (query && data.results.length>0){
        await updatesearchcount(query, data.results[0]);
      }
    }catch(error){
      console.error('Error fetching movies :', error);
      seterrormsg("Error fetching movies. Try again later!");
    }finally{
      setloading(false);
    }
  }

  const loadTrendingmovies= async() =>{
    try{
      const movies=await getTrendingMovies()
      setTrendingMovies(movies);
    }catch(error){
      console.error(error)
    }
  }
  useEffect(()=>{
    fetchmovies(debounce);
  }, [debounce]);

  useEffect(()=>{
    loadTrendingmovies();
  }, [])
  return(
    <main>
      <div className="pattern"/>
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero image" />
          <h1>Explore <span className="text-gradient">Movies</span> You'll Love</h1>
          <Search searchterm={searchterm} setsearchterm={setsearchterm}/>
        </header>
        {trendingMovies.length>0 && (
          <section className="trending">
            <h2>Trending Movies</h2>
            <ul>
              {trendingMovies.map((movie, index)=>(
                <li key={movie.$id}>
                  <p>{index+1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="all-movies">
          <h2>All Movies</h2>
          {loading? (<Spinner />):
          errormsg ? <p className="text-red-500">{errormsg}</p>:
          (<ul>
            {movielist.map((movie) => (
              <Moviecard key={movie.id} movie={movie} />
            ))}
          </ul>)}
        </section>
      </div>
    </main>
  )
}

export default App