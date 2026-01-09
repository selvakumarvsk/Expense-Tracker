import { Link } from 'react-router-dom'
import DeleteExpense from './DeleteExpense'
import { useContext } from 'react'
import { AuthContext } from '../AuthProvider'

const Home = ({data,setData,getMinutesAgo}) => {

const {isLoggedin} = useContext(AuthContext)

  return (
    <>
    <div className='bg-dark'>
        <div className='container'>
        <br/>
            <div className='row flex m-auto'>
            {data.map((item,index)=>(
            <div key={index} className='col-3'>
                <div className="card m-3" style={{width: "18rem"}} >
                <img src={item.image} className="card-img-top img-fluid" alt="No image" style={{ height: "200px", objectFit: "cover" }}/>
                    <div className="card-body">
                        <h5 className="card-title">{item.expense_name}</h5>
                        <p className="card-text">{item.description}</p>
                        <p className='fw-semibold'>Amount: {item.amount_spend}</p>
                        {isLoggedin && <>
                        <Link to={`single-expense/${item.id}`} className="btn btn-sm btn-warning">View</Link>
                        &nbsp;
                        <DeleteExpense id={item.id} data={data} setData={setData}/> </>}
                    </div>
                    <div class="card-footer">
                        <small class="text-body-secondary">Last updated {getMinutesAgo(item.updated_at)}</small>
                    </div>
                </div>
            </div>))}
            </div>
        </div>
    </div>
    </>
  )
}

export default Home