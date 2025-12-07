import { createContext, useState, useEffect } from "react"

export const MovieContext = createContext();

const Context = ({children}) => {
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1);
    const [showCurrentPage, setShowCurrentPage] = useState(1);
    const [currentTrendPage, setCurrentTrendPage] = useState(1);
    const [postPerPage, setPostPerPage] = useState(20)
    const shown = search ? 'search': 'discover'
    const [isToggle, setIsToggle] = useState(false)
    const [movieData, setMovieData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [movieTrailer, setMovieTrailer] = useState(false)
    const [movieTitle, setMovieTitle] = useState('')
    const url1 = `https://api.themoviedb.org/3/${shown}/movie?query=${encodeURIComponent(search)}&include_adult=false&include_video=false&language=en-US&page=${currentPage}&sort_by=popularity.desc`
    const trendingUrl = `https://api.themoviedb.org/3/`;
    const Trend = '/trending/movie/week';



    //*******************Tv shows Page fetch details**************************
    const url2 = `https://api.themoviedb.org/3/${shown}/tv?query=${encodeURIComponent(search)}&include_adult=false&include_video=false&language=en-US&page=${showCurrentPage}&sort_by=popularity.desc`
    const [shows, setShows] = useState([])
    const [trailer, setTrailer] = useState(false)
    const [showTitle, setShowTitle] = useState('')
    const [showIsLoading, setShowIsLoading] = useState(true)
    
    //*****************use effect for Tv Show Page********************************
    const TvShows = async ()=>{
    const response = await fetch(url2, {
      method: "GET",
      headers: {
          accept:'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`,

        },
    })
    const data = await response.json()
    const result = await data.results
    console.log(result)
    setShows(result)
    setShowIsLoading(false)
  }

  useEffect(()=>{
    TvShows()
  }, [search, showCurrentPage])
    
  // ***********************URL1 Use Effect For Home Page*********************************
    useEffect(()=>{
    const fetchMovies = async () => {
      const response = await fetch(url1, {
        method: 'GET',
        headers:{
          accept:'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`,
        },
      })
      const data = await response.json()
      const result = await data.results
      console.log("hello")
      setMovieData(result)
      setIsLoading(false)
     
    }

    fetchMovies();
  },[search, currentPage])


  //******************Trend Fetch State*****************************/
  const [trendItem, setTrendItem] = useState([]);


  //****************Use Effect For Trending Page*******************************
  useEffect(()=>{
    const fetchTrendingShows = async() => {
      const trendPath = search
        ? `search/multi?query=${encodeURIComponent(search)}&include_adult=false&language=en-US&page=${currentTrendPage}`
        : `trending/movie/week?language=en-US&page=${currentTrendPage}`;
      const response = await fetch(`${trendingUrl}${trendPath}`, {
        method: 'GET',
        headers:{
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`,
        },
      })
      const result = await response.json();
      setTrendItem(result?.results || [])
      console.log('Trending fetched:', result)
    }
    fetchTrendingShows();
  }, [search, currentTrendPage])

  // const lastPostIndex = currentPage * postPerPage
  // const firstSliceIndex = lastPostIndex - postPerPage
  // const currentPosts = movieData.slice(firstSliceIndex, lastPostIndex)
  
  return (
    <MovieContext.Provider value={{
        movieData, setMovieData, isLoading, setIsLoading, isToggle, setIsToggle, setCurrentPage,
        currentPage, movieTrailer, setMovieTrailer, search, setSearch, movieTitle, setMovieTitle,
    

        shows,trailer, setTrailer, showTitle, setShowTitle, showIsLoading, setShowIsLoading,
        showCurrentPage, setShowCurrentPage,
       
        //*******************Trend State */
        trendItem, setTrendItem, currentTrendPage, setCurrentTrendPage

    }}>
    {children}
    </MovieContext.Provider >
  )
}

export default Context
