import React, { createContext, useState } from 'react'

const AuthContext = createContext();

const AuthProvider = ({children}) => {
    const [isLoggedin,setIsLoggedin] = useState(
        !!localStorage.getItem('accessToken')
    );
  return (
    <>
    <AuthContext value={{isLoggedin,setIsLoggedin}}>
    {children}
    </AuthContext>
    </>
  )
}

export default AuthProvider
export {AuthContext}