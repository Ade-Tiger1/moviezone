import { useState, useEffect, useContext } from 'react'
import { MovieContext } from '../../../context/Context'
import { Link } from 'react-router-dom'
import {FaSearch} from "react-icons/fa"
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './Nav.css'

const Nav = () => {
    const {isToggle, setIsToggle, search, setSearch} = useContext(MovieContext)
 const [isActivePage, setIsActivePage] = useState("")
  
  return (
    <nav className={`navbar navbar-expand-sm ${isToggle ? "navbar-light bg-white":"navbar-dark bg-dark"} sticky-top`}>
        <div className="container">
            <Link to="/" className="navbar-brand">
                <img src="/images/navicon.png" alt="" className="rounded-circle me-2" style={{width: "40px"}}/>
                <span style={{color: "red", fontWeight: "bold"}}>MovieZone</span>
            </Link>
            <button className="navbar-toggler" type='button' data-bs-toggle="collapse" data-bs-target="#menu">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div id="menu" className="collapse navbar-collapse">
                <ul className="navbar-nav m-auto">
                    <li className="nav-item pe-3"><Link to="/" className="nav-link" style={{color: isActivePage == "home" ? "red": ""}} onClick={()=> setIsActivePage("home")}>Movies</Link></li>
                    <li className="nav-item pe-3"><Link to="/Tvshows" className="nav-link" style={{color: isActivePage == "shows" ? "red": ""}} onClick={()=> setIsActivePage("shows")}>Tv shows</Link></li>
                    <li className="nav-item pe-3"><Link to="/trending" className="nav-link" style={{color: isActivePage == "trending" ? "red": ""}} onClick={()=> setIsActivePage("trending")}>Trending</Link></li>
                    {/* <li className="nav-item pe-3"><Link to="#" className="nav-link" style={{color: isActivePage== "contact" ? "red": ""}} onClick={()=> setIsActivePage("contact")}>Contact</Link></li> */}
                </ul>
                <form action="#" className="d-flex" onSubmit={(e)=> e.preventDefault()}>
                    <input className='nav-input' type='text' placeholder='search...' value={search} onChange={(e)=> setSearch(e.target.value)}/>
                    {/* <button className="btn btn-danger">Search</button> */}
                    {/* <FaSearch size={20} /> */}
                </form> 
                <div className="search-box">
                    <div className='bg-theme' onClick={()=> setIsToggle(!isToggle)}></div>
                    <div className={isToggle ? "toggle-on": "inner-btn-toggle"} onClick={()=> setIsToggle(!isToggle)}>
                        {/* {search} */}
                    </div>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Nav
