import { useContext } from 'react'
import { MovieContext } from '../context/Context'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from './my-pages/home/Home'
import Show from './my-pages/shows/Show'
import Nav from './component/navbar/Nav'
import {Movie} from './my-pages/movieid/Movie'
import Footer from './component/footer/Footer'
import './App.css'
import Showid from './my-pages/showid/Showid'
import Trending from './my-pages/trending/Trending'
import TrendinDetail from './my-pages/trendingid/TrendingDetail'


function App() {
  const {isToggle} = useContext(MovieContext)

  return (
    <div className={isToggle ? "App-light": "App-dark"}>
      <Router>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/movie/:id' element={<Movie />} />
          <Route path='/Tvshows' element={<Show />} />
          <Route path='/Tvshows/:id' element={<Showid />} />
          <Route path='/trending' element={<Trending />} />
          <Route path='/trending/:id' element={<TrendinDetail />} />
        </Routes>
        <Footer /> 
      </Router>
    </div>
  )
}

export default App
