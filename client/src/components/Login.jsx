import React, { useContext, useState } from 'react'
import { AuthContext } from '../AuthProvider'
import { useNavigate } from 'react-router-dom'
import { AxiosInstance } from '../AxiosInstance'

const Login = () => {

const [username,setUsername] = useState('')
const [password,setPassword] = useState('')
const [loading,setLoading] = useState(false)
const [error,setError] = useState({})

const navigate = useNavigate()
const {setIsLoggedin} = useContext(AuthContext)

const handleRegister = async(e) => {
    e.preventDefault()
    const registerData = {
        username,
        password
    }
    setLoading(true)
    try{
        const response = await AxiosInstance.post(`/token/`,registerData)
        console.log(response.data)
        localStorage.setItem('accessToken',response.data.access)
        localStorage.setItem('refreshToken',response.data.refresh)
        setUsername('')
        setPassword('')
        setIsLoggedin(true)
        navigate('/')
    }catch(error){
        console.error("error=>",error.response.data)
        setError(error.response.data)
    }finally{
        setLoading(false)
    }
}
  return (
    <div className='bg-dark text-light vh-100 row d-flex justify-content-center align-items-center'>
    <form className='col-md-4 bg-light text-dark p-4 rounded' onSubmit={handleRegister}>
        <h4 className='d-flex justify-content-center'>Login</h4>
        <div className='mb-2'>
        <label htmlFor="username">Username</label>
        <input type="text" className='form-control' id='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
        {error.username && <p className='text-danger'>{error.username}</p>}
        </div>
        <div className='mb-3'>
        <label htmlFor="password">Password</label>
        <input type="password" className='form-control' id='password' value={password} onChange={(e)=>setPassword(e.target.value)} />
        {error.password && <p className='text-danger'>{error.password}</p>}
        </div>
        {loading?(
        <button type="submit" className='btn btn-sm btn-primary' disabled>Login</button>):(
            <button type="submit" className='btn btn-sm btn-primary'>Login</button>
        )}
    </form>
    </div>
  )
}

export default Login