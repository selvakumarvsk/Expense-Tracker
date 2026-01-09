import React, { useEffect, useState } from 'react'

const Dashboard = ({data,category,filterCategory,setFilterCategory,getMinutesAgo}) => {

const [cats,setCats] = useState('')
const [catTotal,setCatTotal] = useState(0)
const [total,setTotal] = useState(0)

const dataFilter = (type) => {
    setCats(type)
    const fil = data.filter(item=>item.category===type)
    setFilterCategory(fil)
    console.log(filterCategory)
    }

useEffect(()=>{
    const fetchCatTotal = () =>{
    const cattot = filterCategory.reduce((acc,item)=>acc + Number(item.amount_spend),0)
    setCatTotal(cattot)
    }
    fetchCatTotal();
    const fetchTotal =()=>{
        const tot = data.reduce((acc,item)=>acc + Number(item.amount_spend),0)
        setTotal(tot)
    }
    fetchTotal();
},[filterCategory,data])

  return (
    <div className='bg-dark'>
        <div className='text-light bg-dark pb-4'>
        <div className='row'>
        <ul className="col-2 nav flex-column px-4 pt-4">
            <li className="nav-item">
                {category.map((item,index)=>(
                <a key={index} className="nav-link active text-light" style={{cursor:"pointer"}} aria-current="page" onClick={()=>dataFilter(item.type)}>{item.type}</a>))}
            </li>
        </ul>
        <div className='col-10'>
           <br/>
                <div className='row flex'>
                <div className='col-8 mb-3 '>
                    {cats.length>0 && 
                    <>
                    <h5 className=' text-warning'>{cats}</h5>
                    <table class="table table-striped">
                        <thead>
                            <tr>
                            <th scope="col">Updated at</th>
                            <th scope="col">Expense</th>
                            <th scope="col">Amount</th>
                            </tr>
                        </thead>
                {filterCategory.map((item,index)=>(
                        <tbody key={index}>
                            <tr>
                            <th scope="row">{getMinutesAgo(item.updated_at)}</th>
                            <td>{item.expense_name}</td>
                            <td>{item.amount_spend}</td>
                            </tr>
                        </tbody>))}
                    </table></>}
                    <div>
                        <h5>Total amount spend on all category : {total}</h5>
                        {cats.length>0 && <h6>Amount spend on {cats.toLowerCase()} is {catTotal}</h6> }
                    </div>
                </div>
                </div>
        </div>
        </div>
    </div>
    </div>
  )
}

export default Dashboard