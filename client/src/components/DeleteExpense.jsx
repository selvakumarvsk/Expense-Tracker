import React from 'react'
import { AxiosInstance } from '../AxiosInstance'

const DeleteExpense = ({id,data,setData,filterCategory,setFilterCategory}) => {

    const handleDelete = async(e) => {
        e.preventDefault()

        try{
            await AxiosInstance.delete(`/expence/${id}/`)
            setData(data.filter((item) => item.id !== id));
            setFilterCategory(filterCategory.filter((item) => item.id !== id));
        }catch(error){
            console.error("error=>",error.response.data)
        }
    }
  return (
    <>
    <button className="btn btn-sm btn-danger" onClick={handleDelete}>Delete</button>
    </>
  )
}

export default DeleteExpense