"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
const Order = () => {

  const order_date_ref = useRef();
  const cus_id_ref = useRef();
  const [data, setData] = useState([]);
  useEffect(()=>{
    fetch("http://localhost:7100/api/Getcustomer")
    .then(e=>e.json())
    .then((data)=>{
      setData(data.data);
      console.log(data.data);
    });
  },[]);
  
const handelOrder = async(e)=>{
  e.preventDefault();
  const obj = {
    order_date : order_date_ref.current.value,
    customer_id : cus_id_ref.current.value
  }
  try{ 
    const response = await fetch("http://localhost:7100/api/order",{
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(obj)
  });
  const data = await response.json();
  if(!response.ok){
     toast.error(data.message);
  }else{
     toast.success(data.message);
  }
  }catch(error){
 toast.error("Server error", error);
  }
}
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{textDecoration: 'none', fontSize: '20px'}}>Admin</Link>
          <h4 className="text-white">Please book order in order page!</h4>
        </Container>
      </Navbar>
      <br /><br /><br />
      <form onSubmit={handelOrder} className="container card" style={{ width: '35rem', height: '30rem', padding: '25px', border: 'none'}}><br />
        <h4 className="text-center" style={{ padding: '15px', fontSize: '20px', background: 'red', color: 'white' }}>Make a order</h4><br /><br />
        <select ref={cus_id_ref} className="form-control" style={{padding: '10px', fontSize: '20px'}}>
          <option>Choose Your Name</option>
          {
            data.map((ele)=>{
              return<div>
                <option value={ele.id}>{ele.name}</option>
              </div>
            })
          }
        </select>
        <br /><br />
        <label>
          <input type="date" className="form-control" ref={order_date_ref} style={{padding: '10px', fontSize: '20px'}}/>
        </label>
        <br/><br/>
        <button type="submit" style={{ padding: '10px', fontSize: '20px', borderRadius: '0px', background: 'navy', color: 'white'}}>Order now</button>
      </form>
      <ToastContainer/>
    </div>
  )
}

export default Order;