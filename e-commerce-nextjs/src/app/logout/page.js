"use client";
import { Container, Navbar } from "react-bootstrap";
import { useAuth } from "../auth/page";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
const Logout = () => {
  const {logout, user} = useAuth();

  const handleLogout = ()=>{
    toast.success("Logged out successfully!");
    setTimeout(()=>{
    logout();
    window.location.href = "/";
    }, 2000);
  }
  console.log("User :", user)
  return (
    <div>
      <Navbar style={{ background: "#0081a7"}}>
        <Container>
          <Link href="/" style={{textDecoration: 'none', color: '#fff', fontSize: '20px', padding: '10px'}}><IoMdHome/> Home</Link>
        </Container>
      </Navbar>
      <div style={{ width: '40rem', height: '30rem', padding: '30px', textAlign: 'center', margin: 'auto', marginTop: '10rem'}}>
        <h3>Logout Page
          <hr/>
        </h3>
        <p style={{marginTop: '10rem'}}>Click here to Logged Out your account?</p>
        <button onClick={handleLogout} style={{color: 'navy', fontSize: '20px', fontWeight: 'bold', marginTop: '1rem', border: 'none', padding: '5px 20px'}}>Logout</button>
      </div>
      <ToastContainer/>
    </div>
  )
}

export default Logout;
