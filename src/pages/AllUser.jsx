import React,{useState,useEffect} from 'react'
import { AxiosInstance } from '../config/axiosInstance'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const AllUser = () => {
    const [users,setUsers]=useState([])
    async function getAllusers(){
        let resp=await AxiosInstance.get("/users")
        console.log(resp.data);
        setUsers(resp.data)
        
    }
    useEffect(()=>{
        getAllusers()
    },[])
    useEffect(()=>{
        getAllusers();
    },[])
    const handleDeleteUser=async (id)=>{
        await AxiosInstance.delete(`/users/${id}`);
        toast.success("user Delted")
        getAllusers()
    }
  return (
    <div>
    <h1 className='font-bold text-xl'>AllUser</h1>
    <main>
        {users.length===0?<p>No users available</p>:<section>
            {users.map((ele)=>{
                return (

                    <div key={ele.id} className='border border-gray-300 shadow rounded p-5'>
                        <h4>{ele.fullname}</h4>
                        <p>{ele.email}</p>
                        <p>{ele.password}</p>
                        <button className='border px-4 me-2' onClick={()=>handleDeleteUser(ele.id)}>Delete</button>
                        <Link to={`/edit/${ele.id}`} className='border px-4 me-2'>Edit</Link>
                        
                    </div>
                )
            })}
        </section>}
    </main>
    
    
    </div>

  )
}

export default AllUser