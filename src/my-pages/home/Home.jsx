import React, { useState, useEffect, useContext } from 'react'
import { AiFillPlayCircle } from 'react-icons/ai';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "./Home.css"
import { Link } from 'react-router-dom';
import { MovieContext } from '../../../context/Context';


const Home = () => {
  const {currentPage, setCurrentPage, isToggle, movieData, setMovieData, isLoading, setIsLoading} = useContext(MovieContext)
  const movieImage = 'https://image.tmdb.org/t/p/w500/'
  // const [currentPage, setCurrentPage] = useState(1);
  // const [postPerPage, setPostPerPage] = useState(20)

  const paginateArray = [];
  for (let i = 1; i <= currentPage; i++) {
    paginateArray.push(i);
  }
  
  const images = [
    {id: 1, images: "/images/venom2.jpg"},
    {id: 2, images: "/images/howcar.jpg"},
    {id: 3, images: "/images/Avengers.jpg"},
    {id: 4, images: "/images/captainAmerica1.jpg"}
  ]

  
  
//fetch('https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', options)
//each pages has 20 post



    const responsive = {
    superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};

  // const lastPostIndex = currentPage * postPerPage
  // const firstSliceIndex = lastPostIndex - postPerPage
  // const currentPosts = movieData.slice(firstSliceIndex, lastPostIndex)


  return (
    <div>
      <Carousel arrows={false} 
                infinite={true}
                showDots={true} 
                responsive={responsive}
                autoPlay={true}
                autoPlaySpeed={3000}
                transitionDuration={3000}
                customTransition="all .5"
                swipeable={true}
                containerClass="carousel-container"
      >
        {/* {images.map((pics) => (
        <div className='images' key={pics.id}>
          <img
            src={pics.images}
            alt={`carousel-img-${pics.id}`}
            
          />
        </div>
      ))} */}

      {images.map((pics) => (
        <div
          className='images'
          key={pics.id}
          style={{
            backgroundImage: `url(${pics.images})`
          }}
        >
        </div>
      ))}
      </Carousel>
      
      {/* mapping through movieData State */}
      <div className="container">
        <h2 className={isToggle ? "text-center text-dark mt-4 mb-4": "text-center text-white mt-4 mb-4"}><b className='text-danger'>See</b> Movies</h2>
        <div className="row align-items-center">
          {isLoading && <h5 className={isToggle ? 'text-center': 'text-center text-white'}>L<b className='text-danger'>o</b>ading...</h5>}
          {movieData.map((movies) => ( 
            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 mb-3 d-flex align-items-center imageList" style={{display: 'flex'}} key={movies.id}>
                <Link to={`/movie/${movies.id}`} className="imageItems display-link">
                  {/* <AiFillPlayCircle className='icon' color='beige' fontSize={25} id='play-icon' /> */}
                  <img src={movies.poster_path ? `${movieImage}${movies.poster_path}`: '/images/venom2.jpg'} alt="Movie Posters" />
                  <h4 style={{fontSize: `${movies.title.length > 25 ? '10px': '16px'}`}} className='mt-2'>{movies.title}</h4>
                </Link>
            </div>
          ))}
        </div>
      </div>

      {/* pagination */}
      {/* pagination */}
      <div className="d-flex justify-content-center gap-3 mb-5">

        {/* PREV */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          Prev
        </button>

        {/* PAGE NUMBERS */}
        {paginateArray.map((page, index) =>
          page >= 5 ? null : (
            <button type="button" key={index} className={`btn ${currentPage === page? "btn-danger": isToggle? "btn-outline-primary": "btn-outline-primary"}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          )
        )}

        {/* NEXT */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={currentPage === 100}
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>

    </div>
  )
}

export default Home
