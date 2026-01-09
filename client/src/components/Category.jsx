import { Link } from 'react-router-dom'
import DeleteExpense from './DeleteExpense'
import { useState } from 'react'

const Category = ({data,setData,category,filterCategory,setFilterCategory,getMinutesAgo}) => {

const [catTitle,setCatTitle] = useState('')

const dataFilter = (type) => {
    setCatTitle(type)
    const fil = data.filter(item=>item.category===type)
    setFilterCategory(fil)
    console.log(filterCategory)
    }

  return (
    <>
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
            {filterCategory.length>0?(<>
            <h5 className='px-4 text-warning'>{catTitle}</h5>
                {filterCategory.map((item,index)=>(
                <div key={index} className='col-3 mb-3'>
                    <div className="card m-1" style={{width: "18rem"}} >
                    <img src={item.image} className="card-img-top img-fluid" alt="No image" style={{ height: "200px", objectFit: "cover" }}/>
                        <div className="card-body">
                            <h5 className="card-title">{item.expense_name}</h5>
                            <p className="card-text">{item.description}</p>
                            <p className='fw-semibold'>Amount: {item.amount_spend}</p>
                            <Link to={`single-expense/${item.id}`} className="btn btn-sm btn-warning">View</Link>
                            &nbsp;
                            <DeleteExpense id={item.id} data={data} setData={setData} filterCategory={filterCategory} setFilterCategory={setFilterCategory}/>
                        </div>
                        <div class="card-footer">
                            <small class="text-body-secondary">Last updated {getMinutesAgo(item.updated_at)}</small>
                        </div>
                    </div>
                </div>))}
                </>):(<>
                <div className='col-12 '>
                    <h4 className='text-warning'>Select a category to view</h4>
                </div>
                </>)}
                </div>
        </div>
        </div>
    </div>
    </>
  )
}

export default Category