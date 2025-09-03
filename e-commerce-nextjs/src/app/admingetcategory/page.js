'use client';

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { BiRefresh } from "react-icons/bi";

const GetAdminCategory = ()=>{
  const [category, setCategory] = useState([]);
  const [ids, setIds] = useState("");
  const [categoryname, setCategoryName] = useState("");
  const [msg, setMsg] = useState(false);
  const nmRef = useRef();

  useEffect(()=>{
    fetch("http://localhost:7100/api/get_category")
      .then(e => e.json())
      .then((data) => {
        setCategory(data.data);
        console.log(data.data);
      })
  },[]);

  const handleDelete = async(id)=>{
      try{
        const response = await fetch(`http://localhost:7100/api/del_category/${id}`, {
          method: "DELETE",
          headers : {"Content-Type": "application/json"}
        })
        const data = await response.json();
        if(!response.ok){
           toast.error(data.message);
        }else{
           toast.success(data.message);
        }
        // if(window.confirm("Are you sure to delete category data!")){
           setCategory(category.filter(u => u.id !== id));
        // }
      }catch(error){
        toast.error("Server error :", error);
      }
  }

  const edit = (id)=>{
     const ids_finds = category.find(u=> u.id == id);
     setMsg(ids_finds.id);
     if(ids_finds){
       setIds(ids_finds.id);
       setCategoryName(ids_finds.name);
     }
  }

   const handlePut = async (e) =>{
    e.preventDefault();
    if(!nmRef.current.value){
       toast.error("Input fields fill are required!")
    }
    try {
      const response = await fetch(`http://localhost:7100/api/put_category/${ids}`,{
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({category_name: nmRef.current.value})
      })
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message);
      } else {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error("Server error :", error);
    }
  }
  const refresh = ()=>{
    window.location.href = "/admingetcategory";
  }
  return (
    <div>
      <Navbar className="bg-dark p-2">
        <Container>
          <Link href="/admin" style={{textDecoration: 'none', fontSize: '20px', color: 'white'}}>Admin</Link>
          <button onClick={refresh} style={{background: 'none', border: 'none', fontSize: '27px', color: 'white'}}><BiRefresh /></button>
        </Container>
      </Navbar>
      <br/><br/>
        {
         category.map((ele)=>{
          return<>
          <div className="container card mt-5" style={{padding: '40px', boxShadow: '0px 0px 10px #ccc', position: 'relative'}}>
            <img src={ele.image} style={{width: '80px', height: '80px'}}/>
              <p className="mt-3" style={{fontSize: '20px'}}><b>Category Name : </b> {ele.name}</p><br/>
              <td style={{marginLeft: '60rem', marginTop: '-30px', position: 'absolute', padding: '20px'}}>
                <button onClick={() => handleDelete(ele.id)} className="btn btn-danger"><AiOutlineDelete /> Delete</button>&nbsp;&nbsp;&nbsp;
                <button onClick={() => edit(ele.id)} className="btn btn-info text-white"><CiEdit />Edit</button>
              </td>
          </div>
          </>
         })
        }
        <div>
          {
            msg != "" ?
            <form onSubmit={handlePut} className="card" style={{ width: '24rem', height: '14rem', padding: '20px', boxShadow: '0px 0px 5px 2px #999', marginLeft: '55rem', position: 'fixed', marginTop: '-20rem'}}>
              <h5 className="text-center">Update Category Page</h5>
              <hr />
              <input type="text" value={categoryname} className="form-control" ref={nmRef} placeholder="Enter Category Name" onChange={(e) => setCategoryName(e.target.value)} />
              <br />
              <button type="submit" className="btn btn-success">Save Changes</button>
            </form>
            :
            null
          }
        </div>
        <ToastContainer/>
    </div>
  )
};
export default GetAdminCategory;