'use client';
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { IoIosHome } from "react-icons/io";
import { useAuth } from "../auth/page";
import { ToastContainer, toast } from "react-toastify";
import { AiFillEyeInvisible } from 'react-icons/ai';
import { AiFillEye } from "react-icons/ai";

const page = () => {
  const nmRef = useRef();
  const emRef = useRef();
  const passRef = useRef();
  const { user } = useAuth();
  const [pending, setPending] = useState(false);
  const [nmerr, setNmerr] = useState(false);
  const [emerr, setEmerr] = useState(false);
  const [passerr, setPasserr] = useState(false);
  const [passerr1, setPasserr1] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(false);
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!nmRef.current.value || !emRef.current.value || !passRef.current.value) {
      toast.error("All fields are must be required!");
      return;
    }

    const obj = {
      name: nmRef.current.value,
      email: emRef.current.value,
      password: passRef.current.value
    };

    try {
      const response = await fetch("http://localhost:7100/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error("Response error");
      } else {
        toast.success("Registration Successfully!");
        setPending(true);
        setTimeout(() => {
          setPending(false);
          window.location.href = "/login";
        }, 2000);
      }
      console.log("Data :", data);
    } catch (error) {
      toast.error("Server error!", error);
    }
  }

  const ErrorShow1 = (items) => {
    let check = /^\s+|[a-zA-Z]+$/;
    if (!check.test(items)) {
      setNmerr(true);
    } else {
      setNmerr(false);
    }
  }


  const ErrorShow2 = (items) => {
    let check = /^[a-z|0-9]+[@]+[a-z]+[.]+[a-z]+$/;
    if (!check.test(items)) {
      setEmerr(true);
    } else {
      setEmerr(false);
    }
  }


  const ErrorShow3 = (items) => {
    let check = /^[0-9|a-z]+$/;
    if (!check.test(items)) {
      setPasserr(true);
    } else if (items.length >= 8) {
      setPasserr1(true);
    } else {
      setPasserr(false);
      setPasserr1(false);
    }
  }

  const Reset = () => {
    nmRef.current.value = "";
    emRef.current.value = "";
    passRef.current.value = "";
    window.location.reload();
  };

  console.log("User is :", user);
  return (
    <div style={{ background: 'url(https://t4.ftcdn.net/jpg/01/93/30/87/360_F_193308746_qzYdWJo8ZIP90POXtJ6Dy7L8PeaIvkHb.jpg)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover', height: '100vh' }}>
      <Navbar style={{ boxShadow: '0px 0px 5px 2px #999' }}>
        <Container>
          <Link href="/" style={{ textDecoration: 'none', fontSize: '20px', color: '#fff' }}><IoIosHome /> Home</Link>
        </Container>
      </Navbar>
      <br />
      <form onSubmit={handleRegister} className="card" style={{ margin: 'auto', width: "30rem", padding: "30px", background: '#ccc', backdropFilter: 'blur(20px)', marginTop: '6rem', borderRadius: '10px' }}>
        <br />
        <p className="text-center">REGISTER YOUR ACCOUNT?</p>
        <hr />
        <label style={{ margin: '0px' }}>
          <input type="text" className="form-control" placeholder="Enter Name" style={{ borderRadius: "25px", padding: "12px", background: 'none', border: 'none' }} ref={nmRef} onKeyUp={(e) => ErrorShow1(e.target.value)} />
          <hr />
          {nmerr ? <span className="text-danger">Enter only Alphabets</span> : null}
        </label><br />
        <label>
          <input type="text" className="form-control" style={{ borderRadius: "25px", padding: "12px", background: 'none', border: 'none' }} placeholder="Enter Email" ref={emRef} onKeyUp={(e) => ErrorShow2(e.target.value)} />
          <hr />
          {emerr ? <span className="text-danger">Email Write</span> : null}
        </label><br />
        <label>
          {passerr ? <span className="text-danger">Password Error</span> : null}
          <input type={showPassword ? "text" : "password"} disabled={passerr1 ? true : false} className="form-control" style={{ borderRadius: "25px", padding: "12px", background: 'none', border: 'none' }} placeholder="Enter Password" ref={passRef} onKeyUp={(e) => ErrorShow3(e.target.value)} />
          <hr />
          <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', left: '26rem', bottom: '215px', cursor: 'pointer' }} className="mt-1">{!showPassword ? <AiFillEyeInvisible className="text-danger" /> : <AiFillEye className="text-success" />}</span>
        </label><br />
        <div style={{display: 'flex', gap: '20px'}}>
          <p className="text-primary">I have not any square account?</p>
          <button type="submit" style={{background: '#878', color: 'white', border: 'none', padding: '1px 10px'}} disabled={pending}>{pending ? "Proccessing..." : "Register"}</button>
          <button type="reset" onClick={() => Reset()} style={{ background: '#966', color: 'white', border: 'none', padding: '1px 10px' }}>Reset</button>
        </div>
        <hr/>
        <div style={{display: 'flex'}}>
          <Link href="/login">Login</Link>&nbsp;&nbsp;
          <p>I have an already account?</p>
        </div>
      </form>
      <div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default page;
