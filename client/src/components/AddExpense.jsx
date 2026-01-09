import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AxiosInstance } from '../AxiosInstance'

const AddExpense = ({category,setData}) => {

const [expenseName,setExpenseName] = useState('')
const [description,setDescription] = useState('')
const [amount,setAmount] = useState('')
const [image,setImage] = useState('')
const [cat,setCat] = useState('')

const navigate = useNavigate()

const handleNew =async(e)=>{
    e.preventDefault()

    const add = {
        expense_name:expenseName,
        description,
        amount_spend:amount,
        image,
        category:cat}
    
    try{
        const response = await AxiosInstance.post(`http://127.0.0.1:8000/api/expence/`, add,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
        setData(item=>[...item,response.data])
        setExpenseName('')
        setDescription('')
        setAmount('')
        setImage('')
        setCat('')
        navigate('/')
    }catch(error){
        console.error("error=>",error.response.data)
    }

}

  return (
    <div className='bg-dark text-light vh-100 row d-flex justify-content-center align-items-center'>
    <form className='col-md-4 bg-light text-dark p-4 rounded' onSubmit={handleNew}>
        <h4 className='d-flex justify-content-center'>Add new expense</h4>
        <div className='mb-2'>
        <label htmlFor="name">Expense name</label>
        <input type="text" className='form-control' id='name' value={expenseName} onChange={(e)=>setExpenseName(e.target.value)}/>
        </div>
        <div className='mb-2'>
        <label htmlFor="description">Description</label>
        <input type="text" className='form-control' id='description' value={description} onChange={(e)=>setDescription(e.target.value)}/>
        </div>
        <div className='mb-3'>
        <label htmlFor="amount">Amount</label>
        <input type="number" className='form-control' id='amount' value={amount} onChange={(e)=>setAmount(e.target.value)} />
        </div>
        <div className='mb-3'>
        <label htmlFor="iamge" className='px-2'>Image</label>
        <input type="file" id='image' value={image} onChange={(e)=>setImage(e.target.files[0])}/>
        </div>
        <div className='mb-3'>
        <label htmlFor="category" className='px-2'>Category</label>
        <select id="category" value={cat} onChange={(e)=>setCat(e.target.value)}>
             <option value="">-- Select Category --</option>
            {category.map((item,index)=>(
            <option key={index} value={item.id}>{item.type}</option>))}
        </select>
        </div>
        <button type="submit" className='btn btn-sm btn-primary'>Submit</button>
    </form>
    </div>
  )
}

export default AddExpense