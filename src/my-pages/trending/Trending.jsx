import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AiFillPlayCircle } from 'react-icons/ai'
import { MovieContext } from '../../../context/Context'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './Trending.css'

const Trending = () => {
  const { currentTrendPage, setCurrentTrendPage, trendItem, isToggle } = useContext(MovieContext)
  const movieImageBase = 'https://image.tmdb.org/t/p/w500'

  const paginateArray = []
  for (let i = 1; i <= currentTrendPage; i++) {
    paginateArray.push(i)
  }

  const isLoading = !trendItem || trendItem.length === 0

  return (
    <div className="container">
      <h2 className={isToggle ? 'text-center text-dark mt-4 mb-4' : 'text-center text-white mt-4 mb-4'}>
        <b className='text-danger'>Trending</b> Movies
      </h2>
      <div className="row g-3 align-items-stretch">
        {isLoading && (
          <h5 className={isToggle ? 'text-center' : 'text-center text-white'}>
            L<b className='text-danger'>o</b>ading...
          </h5>
        )}
        {trendItem.map((movie) => (
          <div
            className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 mb-3 d-flex align-items-center imageList"
            style={{ display: 'flex' }}
            key={movie.id}
          >
            <Link to={`/trending/${movie.id}`} className="imageItems display-link">
              {/* <AiFillPlayCircle className='icon' color='beige' fontSize={25} id='play-icon' /> */}
              <img
                src={movie.poster_path ? `${movieImageBase}${movie.poster_path}` : '/images/venom2.jpg'}
                alt={movie.title || movie.name || 'Trending Poster'}
              />
              <h4
                style={{ fontSize: `${(movie.title || movie.name || '').length > 25 ? '10px' : '16px'}` }}
                className='mt-2 text-truncate'
              >
                {movie.title || movie.name}
              </h4>
            </Link>
          </div>
        ))}
      </div>


      {/* pagination */}
      <div className="d-flex justify-content-center gap-3 mb-5">

        {/* PREV */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={currentTrendPage === 1}
          onClick={() => setCurrentTrendPage(prev => prev - 1)}
        >
          Prev
        </button>

        {/* PAGE NUMBERS */}
        {paginateArray.map((page, index) =>
          page >= 5 ? null : (
            <button type="button" key={index} className={`btn ${currentTrendPage === page? "btn-danger": isToggle? "btn-outline-primary": "btn-outline-primary"}`}
              onClick={() => setCurrentTrendPage(page)}
            >
              {page}
            </button>
          )
        )}

        {/* NEXT */}
        <button type="button" className={`btn ${isToggle ? "btn-outline-primary" : "btn-outline-primary"}`} disabled={currentTrendPage === 100}
          onClick={() => setCurrentTrendPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Trending