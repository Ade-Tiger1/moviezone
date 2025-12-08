import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AiFillPlayCircle } from 'react-icons/ai';
import { MovieContext } from '../../../context/Context'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "./Show.css";

const Show = () => {
  const movieImage = 'https://image.tmdb.org/t/p/w500'
  const {showCurrentPage, setShowCurrentPage, shows, isToggle, showIsLoading, setShowTitle, setTrailer} = useContext(MovieContext)
  
  const paginateArray = [];
  for (let i = 1; i <= showCurrentPage; i++) {
    paginateArray.push(i);
  }
  
  return (
    <div className="container">
        <h2 className={isToggle ? "text-center text-dark mt-4 mb-4": "text-center text-white mt-4 mb-4"}><b className='text-danger'>See</b> Shows</h2>
        <div className="row g-3 align-items-stretch">
          {showIsLoading && <h5 className={isToggle ? 'text-center': 'text-center text-white'}>L<b className='text-danger'>o</b>ading...</h5>}
          {shows.map((movies) => ( 
            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 mb-3 d-flex align-items-center imageList" style={{display: 'flex'}} key={movies.id}>
                <Link to={`/Tvshows/${movies.id}`} className="imageItems display-link">
                  {/* <AiFillPlayCircle className='icon' color='beige' fontSize={25} id='play-icon' /> */}
                  <img src={movies.poster_path ? `${movieImage}${movies.poster_path}`: '/images/venom2.jpg'} alt="Movie Posters" />
                  <h4 style={{fontSize: `${movies.name.length > 25 ? '10px': '16px'}`}} className='mt-2 text-truncate'>{movies.name}</h4>
                </Link>
            </div>
          ))}
        </div>


        {/* pagination */}
        <div className="d-flex justify-content-center gap-3 mb-5">

        {/* PREV */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={showCurrentPage === 1}
          onClick={() => setShowCurrentPage(prev => prev - 1)}
        >
          Prev
        </button>

        {/* PAGE NUMBERS */}
        {paginateArray.map((page, index) =>
          page >= 5 ? null : (
            <button type="button" key={index} className={`btn ${showCurrentPage === page? "btn-danger": isToggle? "btn-outline-primary": "btn-outline-primary"}`}
              onClick={() => setShowCurrentPage(page)}
            >
              {page}
            </button>
          )
        )}

        {/* NEXT */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={showCurrentPage === 100}
          onClick={() => setShowCurrentPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Show
