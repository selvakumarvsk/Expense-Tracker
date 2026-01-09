import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Navbar = () => {

  const {isLoggedin,setIsLoggedin} = useContext(AuthContext)

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedin(false)
  }

  return (
    <>
    <div className='navbar bg-light shadow-lg sticky-top'>
        <div className='navbar-brand mx-4'>
            <Link to={'/'} className='fw-bold h3' style={{textDecoration:"none"}}>Expense tracker</Link>
        </div>
        <div className='mx-4'>
          {!isLoggedin?(<>
            <Link to={'login/'} className='btn btn-dark fw-semibold px-4'>Login</Link>
            &nbsp;
            <Link to={'register/'} className='btn btn-secondary fw-semibold px-4'>Register</Link>
            </>):(<>
            <Link to={'add-expense/'} className='navbar-brand text-primary fs-6'>+ Add More</Link>
            <span className='fs-5'>| </span>
            &nbsp;
            <Link to={'/'} className='navbar-brand fs-6'>Home</Link>
            &nbsp;
            <Link to={'category/'} className='navbar-brand fs-6'>Category</Link>
            &nbsp;
            <Link to={'dashboard/'} className='navbar-brand fs-6'>Dashboard</Link>
            &nbsp;
            <button className='btn btn-link navbar-brand fs-6 text-danger' onClick={handleLogout}>Logout</button>
              </>)}
        </div>
    </div>
    </>
  )
}

export default Navbar