'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";

const GetAdminCategory = () => {
  const [subcategory, setSubcategory] = useState([]);
  const [nm, setNm] = useState();
  const [ids, setIds] = useState("");
  useEffect(() => {
    fetch("http://localhost:7100/api/get_subcategory")
      .then(e => e.json())
      .then((data) => {
        setSubcategory(data.data);
        console.log(data.data);
      })
  }, []);

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure to delete Subcategory!")){
      try {
        const response = await fetch(`http://localhost:7100/api/del_subcategory/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" }
        })
        const data = await response.json();
        if (!response.ok) {
          toast.error(data.message);
        } else {
          toast.success(data.message);
          setTimeout(()=>{
            window.location.href="/admingetsubcategory";
          },4000);
        }
        setSubcategory(subcategory.filter(u => u.id !== id));
      } catch (error) {
        toast.error("Server error :", error);
      }
    }
  }

 const EditSubcategory = (id)=>{
   const finds = subcategory.find(u=> u.id === id);
   console.log(finds);
   if(finds){
    setNm(finds.name);
    setIds(finds.id);
   }
 }

 const handleUpdate = async()=>{
   try{
     const response = await fetch(`http://localhost:7100/api/put_subcategory/${ids}`, {
      method: "PUT",
      headers : {"Content-Type": "application/json"},
      body: JSON.stringify({subcategory_name : nm})
     });
     const data = await response.json();
     if(!response.ok){
        toast.error("Response error :", data.message);
     }else{
        toast.success(data.message);
     }
   }catch(error){
    toast.error("Server error :", error);
   }
 }
 
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{ textDecoration: 'none', fontSize: '20px' }}>Admin</Link>
        </Container>
      </Navbar>
      <br />
      <br />
      {
        subcategory.map((ele) => {
          return <>
            <div className="container card mt-5" style={{ padding: '40px', boxShadow: '0px 0px 10px #ccc', display: 'flex'}}>
              <img src={ele.image} style={{ width: '150px', height: '130px'}} />
              <p className="mt-3" style={{ fontSize: '20px' }}><b>Subcategory Name : </b> {ele.name}</p><br />
              <br/>
              <button onClick={() => handleDelete(ele.id)} className="btn  btn-danger" style={{width: '10rem'}}>Delete</button>&nbsp;
              <button className="btn btn-primary" onClick={()=> EditSubcategory(ele.id)} style={{ width: '10rem' }}>Edit</button>
            </div>
          </>
        })
      }
      <ToastContainer />
      <div>
        {
          nm
          ?
            <form className="card" onSubmit={handleUpdate} style={{ marginTop: '-20rem', marginLeft: '50rem', width: '30rem', padding: '45px', position: 'fixed', boxShadow: '0px 0px 10px 2px #999' }}>
              <label>
                Edit Subcategory_Name :
                <input type="text" value={nm} style={{ padding: '10px', fontSize: '20px' }} onChange={(e) => setNm(e.target.value)} className="form-control" />
              </label><br />
              <button className="btn btn-success" style={{ padding: '10px', fontSize: '20px' }}>Save Changes</button>
            </form>
            :
            null
        }
      </div>
    </div>
  )
};
export default GetAdminCategory;