'use client';
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
const AdminProduct = () => {
  const nameRef = useRef();
  const descriptionRef = useRef();
  const priceRef = useRef();
  const stock_quantityRef = useRef();
  const vendor_idRef = useRef();
  const subcategory_idRef = useRef()
  const product_imageRef = useRef();

  const [subcategory, setSubcategory] = useState([]);
  const [vendor, setVendor] = useState([]);
  useEffect(() => {
    fetch("http://localhost:7100/api/get_subcategory")
      .then(e => e.json())
      .then((data) => {
        setSubcategory(data.data);
        console.log(data.data);
      })
  }, []);

  useEffect(() => {
    fetch("http://localhost:7100/api/getvendor")
      .then(e => e.json())
      .then((data) => {
        setVendor(data.data);
        console.log("Vendor get data :", data.data);
      })
  }, []);

  const handleSubCategory = async (e) => {
    e.preventDefault();
    if (nameRef.current.value == "" || product_imageRef.current.value == null || !priceRef.current.value || !subcategory_idRef.current.value || !vendor_idRef.current.value || !stock_quantityRef.current.value || !descriptionRef.current.value) {
      toast.error("All fields are required!");
      return;
    }
    const file = product_imageRef.current.files[0];
    const formData = new FormData();
    formData.append("name", nameRef.current.value);
    formData.append("image", file);
    formData.append("price", priceRef.current.value);
    formData.append("description", descriptionRef.current.value);
    formData.append("stock_quantity", stock_quantityRef.current.value);
    formData.append("vendor_id", vendor_idRef.current.value);
    formData.append("subcategory_id", subcategory_idRef.current.value);
    try {
      const response = await fetch("http://localhost:7100/api/product", {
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
          <h4 className="text-white">Create Product Page and choose file to you!</h4>
        </Container>
      </Navbar>
      <br />
      <form onSubmit={handleSubCategory} className="card" style={{ boxShadow: '0px 0px 15px 0px #999', margin: 'auto', width: '32rem', padding: '30px', gap: '10px'}}>
        <p style={{fontWeight: 'bold', textAlign: 'center'}}>CREATE ORDER BY ADMIN</p>
        <hr />
        <label style={{fontSize: '12px', fontWeight: 'bold'}}>
          Enter Product Name
          <input type="text" id="place" placeholder="Enter Product Name" ref={nameRef} className="form-control" style={{fontSize: '20px' }} />
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Enter Product Price
          <input type="text" id="place" placeholder="Enter Product Price" ref={priceRef} className="form-control" style={{  fontSize: '20px' }} />
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Enter Product Quantity
          <input type="text" id="place" placeholder="Enter Product Quantity" ref={stock_quantityRef} className="form-control" style={{ fontSize: '20px' }} />
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Enter Product Description
          <input type="text" id="place" placeholder="Enter Product Description" ref={descriptionRef} className="form-control" style={{ fontSize: '20px' }} />
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Enter Vendor-Id
          <select ref={vendor_idRef} className="form-control" id="place" style={{ cursor: 'pointer', fontSize: '17px', color: '#888'}}>
            <option>Select Vendor-Id</option>
            {
              vendor.map((ele) => {
                return <>
                  <option value={ele.id}>{ele.name}</option>
                </>
              })
            }
          </select>
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Enter subcategory-Id
          <select ref={subcategory_idRef} className="form-control" style={{ cursor: 'pointer', fontSize: '17px', color: '#777' }}>
            <option>Select Subcategory-Id</option>
            {
              subcategory.map((ele) =>{
                return <>
                  <option value={ele.id}>{ele.name}</option>
                </>
              })
            }
          </select>
        </label>
        <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
          Choose File
          <input type="file" accept="image/*" id="place" placeholder="Choose Image" ref={product_imageRef} className="form-control" style={{ padding: '10px', fontSize: '20px' }} />
        </label><br />
        <button type="submit" className="form-control btn btn-success" style={{ padding: '10px', fontSize: '20px' }}>CreateCategory</button>
      </form>
      <ToastContainer />
    </div>
  )
};



export default AdminProduct;