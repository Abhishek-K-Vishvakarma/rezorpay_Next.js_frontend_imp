'use client';
import Link from "next/link";
import { useRef } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import { useAuth } from "../auth/page";
const Admincategory = () => {
  const nmRef = useRef();
  const imRef = useRef(null);
  const { user } = useAuth();

  const handleCategory = async (e) => {
    e.preventDefault();
    const file = imRef.current.files[0];
    if(nmRef.current.value == "" || !file){
       toast.error("All fields are required!");
       return;
    }
    const formData = new FormData();
    formData.append("category_name", nmRef.current.value);
    formData.append("image", file);
    try {
      const response = await fetch("http://localhost:7100/api/category", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${ user?.data?.admin?.token }`
        },
        body: formData
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message);
      } else {
        toast.success("Category created successfully!");
      }
      console.log("Category Created data :", data);
    } catch (error) {
      toast.error("Server error :", error);
    }
  }
  console.log("user?.data?.admin?.token :", user?.data?.admin?.token);
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{fontSize: '20px', textDecoration: 'none'}}>Admin</Link>
          <h4 className="text-white">Create category Page and choose file to you!</h4>
        </Container>
      </Navbar>
      <br/>
      <form onSubmit={handleCategory} className="card" style={{ margin: 'auto', width: '35rem', height: '28rem', padding: '20px', marginTop: '10%' }}>
        <h3 className="text-center">CREATE CATEGORY</h3>
        <br/>
        <label>
          Enter Category Name
          <input type="text" placeholder="Enter Category Name" ref={nmRef} className="form-control" style={{padding: '10px', fontSize: '20px'}}/>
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
export default Admincategory;