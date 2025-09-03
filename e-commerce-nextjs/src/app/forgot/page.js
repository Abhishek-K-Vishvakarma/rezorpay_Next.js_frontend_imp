"use client"
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Container, Navbar } from "react-bootstrap";
import { IoMdHome } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import { useAuth } from "../auth/page";
const Forgotpassword = () => {
  const emRef = useRef();
  const {em} = useAuth();

  const handleForgot = async (e) =>{
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:7100/api/forgot",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email: emRef.current.value})
      });
      const data = await response.json();
      if(!response.ok){
         toast.error("Response is not ok!");
      }else{
         toast.success("Forgot Password successfully!");
      };
      console.log(data);
    } catch (error) {
    toast.error("Server error", error);
    }
  }
  console.log(em?.data?.user?.email);
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/" style={{ textDecoration: 'none', fontSize: '20px' }}><IoMdHome /> Home</Link>
        </Container>
      </Navbar>
      <form onSubmit={handleForgot} className="card" style={{ width: '60rem', height: '20rem', padding: '20px', margin: 'auto', marginTop: '15rem', boxShadow: "0px 0px 10px #ccc" }}>
        <h3 className="text-center bg-success text-light p-2">Forgot Your Password</h3>
        <br /><br /><br/>
        <div className="row">
         <div className="col-6">
            <input type="text" value={em?.data?.user?.email} className="form-control" style={{ padding: '12px', boxShadow: "0px 0px 10px #ccc"}} placeholder="Email"/>
         </div>
          <div className="col-6">
            <button className="btn btn-info text-light" style={{width: '25rem', padding: '9px', fontSize: '20px', fontWeight: 'bold'}}>Forgot</button>
          </div>
        </div>
      </form>
      <ToastContainer />
    </div>
  )
};

export default Forgotpassword;