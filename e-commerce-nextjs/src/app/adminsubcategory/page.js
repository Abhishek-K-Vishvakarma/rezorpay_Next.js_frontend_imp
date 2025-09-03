'use client';
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
const AdminSubcategory = () => {
  const nmRef = useRef();
  const imRef = useRef(null);
  const c_idRef = useRef();

  const [category, setCategory] = useState([]);
    useEffect(()=>{
      fetch("http://localhost:7100/api/get_category")
        .then(e => e.json())
        .then((data) => {
          setCategory(data.data);
          console.log(data.data);
        })
    },[]);

  const handleSubCategory = async (e) => {
    e.preventDefault();
    if (nmRef.current.value == "" || imRef.current.value == null) {
      toast.error("All fields are required!");
      return;
    }
    const file = imRef.current.files[0];
    const formData = new FormData();
    formData.append("subcategory_name", nmRef.current.value);
    formData.append("image", file);
    formData.append("category_id", c_idRef.current.value);
    try {
      const response = await fetch("http://localhost:7100/api/subcategory", {
        method: "POST",
        body: formData
      })
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message);
      } else {
        toast.success(data.message);
      }
      console.log("Subcategory Created data :", data);
    } catch (error) {
      toast.error("Server error :", error);
    }
  }
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{ fontSize: '20px', textDecoration: 'none' }}>Admin</Link>
          <h4 className="text-white">Create Subcategory Page and choose file to you!</h4>
        </Container>
      </Navbar>
      <br />
      <form onSubmit={handleSubCategory} className="card" style={{ margin: 'auto', width: '35rem', height: '35rem', padding: '20px', marginTop: '10%' }}>
        <h3 className="text-center bg-info p-2">CREATE SUBCATEGORY</h3>
        <hr/>
        <label>
          Enter Subcategory Name
          <input type="text" placeholder="Enter Subcategory Name" ref={nmRef} className="form-control" style={{ padding: '10px', fontSize: '20px' }} />
        </label><br /><br />
        <label>
          Enter Category_id
          <select ref={c_idRef} className="form-control" style={{cursor: 'pointer', padding: '10px', fontSize: '20px'}}>
            <option>Select category_id</option>
            {
               category.map((ele)=>{
                return<>
                <option value={ele.id}>{ele.name}</option>
                </>
               })
            }
          </select>
        </label><br /><br />
        <label>
          Choose File
          <input type="file" accept="image/*" placeholder="Choose Image" ref={imRef} className="form-control" style={{ padding: '10px', fontSize: '20px' }} />
        </label><br /><br />
        <button type="submit" className="form-control btn btn-success" style={{ padding: '10px', fontSize: '20px' }}>CreateCategory</button>
      </form>
      <ToastContainer />
    </div>
  )
};
export default AdminSubcategory;