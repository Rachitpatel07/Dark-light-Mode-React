import React, { useContext } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { ThemeContext } from '../contexts/ThemeProvider'
import { useEffect } from 'react'

const Navbar = () => {

   const {dark, setDark} = useContext(ThemeContext)
//    console.log(dark);
    useEffect(() => {
        if(dark){
            document.documentElement.setAttribute('data-theme', 'dark');
        }else{
            document.documentElement.setAttribute('data-theme', '');
        }
    }, [dark])

    

  return (
    <div className="nav_container">
        <img src="" alt="" />
        <div className='nav_links'> 
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            {dark ? <button onClick={() => setDark(false)}>dark

            </button> : <button onClick={() => setDark(true)
           
                
             }>light</button>}
        </div>
    </div>
  )
}

export default Navbar