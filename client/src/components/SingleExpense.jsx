import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const SingleExpense = ({data,getMinutesAgo}) => {

    const {id} = useParams()
    const[single,setSingle] = useState([])
    const expenceID = Number(id)
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchSingle = () =>{
        const filterSingle = data.filter(item=>item.id===expenceID)
        setSingle(filterSingle)
        console.log(single)
        }
        fetchSingle();
    },[])

  return (
    <>
    <div className='bg-dark text-light d-flex vh-100 justify-content-center align-items-center'>
    <br/>
    {single.length>0 && (<>
    {single.map((item,index)=>(
    <div key={index} class="card mx-3" style={{maxWidth:"770px"}}>
    <div class="row g-0">
        <div class="col-md-4">
        <img src={item.image} class="img-fluid rounded-start" alt="No image"/>
        </div>
        <div class="col-md-8">
        <div class="card-body">
            <h5 class="card-title pt-2">{item.expense_name}</h5>
            <span>Category: </span><span class="card-text text-warning fs-6">{item.category}</span><br />
            <span class="card-text">Description: {item.description}</span><br />
            <p class="card-text">Amount: {item.amount_spend}</p>
            <p class="card-text"><small class="text-body-secondary">Last updated {getMinutesAgo(item.updated_at)}</small></p>
            <button onClick={()=>navigate('edit-expense/')} className="btn btn-sm btn-secondary">Edit</button>
        </div>
        </div>
    </div>
    </div>))}
    </>)}
    </div>
    </>
  )
}

export default SingleExpense