import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AxiosInstance } from '../AxiosInstance'

const EditExpense = ({setData,category}) => {

const {id} = useParams()

const navigate = useNavigate()

const [expenseName,setExpenseName] = useState('')
const [description,setDescription] = useState('')
const [amount,setAmount] = useState('')
const [image,setImage] = useState(null)
const [preview, setPreview] = useState("");
const [cat,setCat] = useState('')


useEffect(()=>{
    const fetchData =async()=>{
    try{
        const response = await AxiosInstance.get(`/expence/${id}/`)
        const data = response.data

        setExpenseName(data.expense_name)
        setDescription(data.description)
        setAmount(data.amount_spend)
        setPreview(data.image)
        setCat(data.category)
    }catch(error){
        console.error("error",error.response.data)
    }
    }
    fetchData();
},[])

const handleEdit =async(e)=>{
    e.preventDefault()

    const formData = new FormData();
    formData.append("expense_name", expenseName);
    formData.append("description", description);
    formData.append("amount_spend", amount);
    formData.append("category", cat);

    // send image only if changed
    if (image) {
      formData.append("image", image);
    }
    
    try{
        const response = await AxiosInstance.put(`/expence/${id}/`, formData,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
        setData((prev)=>prev.map((item)=>item.id === id ? response.data : item));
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
    <form className='col-md-4 bg-light text-dark p-4 rounded' onSubmit={handleEdit} >
        <h4 className='d-flex justify-content-center'>Edit expense</h4>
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
         {/* Image Preview */}
        {preview && (
          <img src={preview} alt="preview" className="img-fluid my-2" style={{ maxHeight: "150px" }}/>
        )}

        {/* Image Upload */}
        <div className="mb-2">
          <label htmlFor='image'>Change Image</label>
          <input type="file" id='image' className="form-control" onChange={(e) => setImage(e.target.files[0])}/>
        </div>
         {/* Category */}
        <div className="mb-3">
          <label htmlFor='category'>Category</label>
          <select className="form-select" id='category' value={cat} onChange={(e) => setCat(e.target.value)} >
            <option value="">-- Select Category --</option>
            {category.map((item) => (
              <option key={item.id} value={item.id}>{item.type}</option>
            ))}
          </select>
        </div>

        <button type="submit" className='btn btn-sm btn-primary'>Submit</button>
    </form>
    </div>
  )
}

export default EditExpense