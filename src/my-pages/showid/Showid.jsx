import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { MovieContext } from '../../../context/Context'
import { AiFillPlayCircle, AiOutlineClose } from 'react-icons/ai';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "./Showid.css"
import TrailerShows from '../trailers/TrailerShows';

const Showid = () => {
    const {id} = useParams()
    const {shows, showIsLoading, isToggle, trailer, setTrailer, setShowTitle} = useContext(MovieContext)
    const movie = shows.find((movies)=> parseInt(movies.id) == parseInt(id))

    if(!id) return <p>Movie ID Missing From URL</p>
    if (!movie) {
    return <p>Loading...</p>; // or nothing, or a spinner
  }

  const getShowTitle = (show)=>{
    setShowTitle(show.name)
    setTrailer(true)
  }

  return (
    <div className='container mt-5'>
          <div id={trailer ? 'container': 'no-container'} className="row g-4 align-items-start">
            {showIsLoading && <h5 className={isToggle ? 'text-center': 'text-center text-white'}>L<b className='text-danger'>o</b>ading...</h5>}
            <div className="col-lg-6 col-md-6 col-sm-12 movie-image">
                <AiFillPlayCircle className={trailer ? 'no-icon': 'icon'} color='green' fontSize={72} id='play-icon' onClick={() => getShowTitle(movie)} />
               {movie.poster_path? (
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} onClick={()=> getShowTitle(movie)} alt={movie.name} />
               ):(
                <p>No poster available</p>
               )}
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12">
                <div className={isToggle ? "title text-dark mb-4": "title text-white mb-4"}>
                    <h2>{movie.name}</h2>
                </div>
                <div className="image-date text-danger">{movie.release_date}</div><br />
                <div className={isToggle ? "image-language text-dark": "image-language text-white"}><b className='text-danger'>Language:</b> {movie.original_language}</div>
                <br />
                <div className={isToggle ? "description text-dark mt-3": "description text-white mt-3"}>
                    <p>{movie.overview}</p>
                </div>
            </div>
          </div>
          {trailer && <TrailerShows onClose={() => setTrailer(false)} showId={movie.id} />}
          <AiOutlineClose className={trailer ? 'close-icon': 'exit-icon'} color={isToggle?'black': 'white' } fontSize={50} onClick={()=> setTrailer(false)} />
    </div>
  )
}

export default Showid
