import { useEffect, useState } from "react"
import Category from "./components/Category"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import SingleExpense from "./components/SingleExpense"
import AddExpense from "./components/AddExpense"
import EditExpense from "./components/EditExpense"
import Dashboard from "./components/Dashboard"
import Register from "./components/Register"
import Login from "./components/Login"
import AuthProvider from "./AuthProvider"
import { AxiosInstance } from "./AxiosInstance"
import ProductedRoute from "./ProductedRoute"
import PublicRoute from "./PublicRoute"

function App() {
 
const[data,setData] = useState([])
const[category,setCategory] = useState([])
const[filterCategory,setFilterCategory] = useState([])

useEffect(()=>{
    const fetch = async() =>{
    try{
        const response = await AxiosInstance.get(`/expence/`)
        setData(response.data)
    } catch(error){
        console.error("error",error.response.data)
    }}
    fetch();
},[data])

useEffect(()=>{
    const fetch = async() =>{
    try{
        const response = await AxiosInstance.get(`/category/`)
        setCategory(response.data)
    } catch(error){
        console.error("error",error.response.data)
    }}
    fetch();

},[category])

const getMinutesAgo = (date) => {
  const now = new Date();
  const created = new Date(date);
  const seconds = Math.floor((now - created) / 1000);

  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} mins ago`;
  if (hours < 24) return `${hours} hours ago`;
  return `${days} days ago`;
};

  return (
    <>
    <AuthProvider>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={ <Home data={data} setData={setData} getMinutesAgo={getMinutesAgo} /> } />
      <Route path="category/" element={ <ProductedRoute> <Category data={data} setData={setData} getMinutesAgo={getMinutesAgo} category={category} setCategory={setCategory} filterCategory={filterCategory} setFilterCategory={setFilterCategory} /> </ProductedRoute> } />
      <Route path="single-expense/:id" element={ <ProductedRoute> <SingleExpense data={data} category={category} getMinutesAgo={getMinutesAgo}/> </ProductedRoute> } />
      <Route path="category/single-expense/:id" element={ <ProductedRoute> <SingleExpense data={data} setData={setData} category={category} getMinutesAgo={getMinutesAgo}/> </ProductedRoute> } />
      <Route path="add-expense/" element={ <ProductedRoute> <AddExpense setData={setData} category={category} filterCategory={filterCategory} setFilterCategory={setFilterCategory} /> </ProductedRoute> } />
      <Route path="single-expense/:id/edit-expense/" element={ <ProductedRoute> <EditExpense data={data} setData={setData} category={category}/> </ProductedRoute> } />
      <Route path="dashboard/" element={ <ProductedRoute> <Dashboard data={data} getMinutesAgo={getMinutesAgo} setData={setData} category={category} setCategory={setCategory} filterCategory={filterCategory} setFilterCategory={setFilterCategory} /> </ProductedRoute> } />
      <Route path="register/" element={ <PublicRoute> <Register /> </PublicRoute> } />
      <Route path="login/" element={ <PublicRoute> <Login /> </PublicRoute> } />
    </Routes>
    </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
