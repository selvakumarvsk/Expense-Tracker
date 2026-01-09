import React, { useState } from 'react'
import { AxiosInstance } from '../AxiosInstance'

const Register = () => {

const [username,setUsername] = useState('')
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [loading,setLoading] = useState(false)
const [error,setError] = useState({})

const handleRegister = async(e) => {
    e.preventDefault()
    const registerData = {
        username,
        email,
        password
    }
    setLoading(true)
    try{
        await AxiosInstance.post(`/register/`,registerData)
        setUsername('')
        setEmail('')
        setPassword('')
        alert('user created successfully')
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
        <h4 className='d-flex justify-content-center'>Register new user</h4>
        <div className='mb-2'>
        <label htmlFor="username">Username</label>
        <input type="text" className='form-control' id='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
        {error.username && <p className='text-danger'>{error.username}</p>}
        </div>
        <div className='mb-2'>
        <label htmlFor="description">Email</label>
        <input type="email" className='form-control' id='description' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        {error.email && <p className='text-danger'>{error.email}</p>}
        </div>
        <div className='mb-3'>
        <label htmlFor="password">Password</label>
        <input type="password" className='form-control' id='password' value={password} onChange={(e)=>setPassword(e.target.value)} />
        {error.password && <p className='text-danger'>{error.password}</p>}
        </div>
        {loading?(
        <button type="submit" className='btn btn-sm btn-primary' disabled>Register</button>):(
            <button type="submit" className='btn btn-sm btn-primary'>Register</button>
        )}
    </form>
    </div>
  )
}

export default Register