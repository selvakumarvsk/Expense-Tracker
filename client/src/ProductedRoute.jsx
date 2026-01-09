import React, { useContext } from 'react'
import { AuthContext } from './AuthProvider'
import { Navigate } from 'react-router-dom'

const ProductedRoute = ({children}) => {
    const {isLoggedin} = useContext(AuthContext)
  return isLoggedin?(
    children
  ):(
    <Navigate to={'/'} />
  )
}

export default ProductedRoute