"use client";
import { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import { useAuth } from "../auth/page";
const LoginPage = () => {
  const emRef = useRef();
  const passRef = useRef();
  const [role, setRole] = useState("user");
  const [err1, setErr1] = useState(false);
  const [err2, setErr2] = useState(false);
  const { login } = useAuth();
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!emRef.current.value || !passRef.current.value) {
      toast.error("All fields are required!");
      return;
    }
    const loginData = {
      email: emRef.current.value,
      password: passRef.current.value,
    };
    const url =
      role === "admin"
        ? "http://localhost:7100/api/ad_login"
        : "http://localhost:7100/api/u_login";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Login failed");
      } else {
        toast.success("Login successful!");
        setTimeout(() => {
          window.location.href = role === "admin" ? "/admin" : "/";
        }, 1000);
      }
      login({data});
    } catch (error) {
      toast.error("Server error");
      console.error("Login error:", error);
    }
  };

  const Error1 = (e)=>{
    let em = /^[a-z|0-9]+[@]+[a-z\.a-z]+$/;
    if(!em.test(e)){
      setErr1(true);
    }else{
      setErr1(false);
    }
  };

  const Error2 = (e) => {
    let regex = /^[0-9]+$/;
    if (e.length >= 8) {
      setErr2(true);
    } else if(!regex.test(e)) {
      setErr2(true);
    }else{
      setErr2(false);
    }
  }

  return (
    <div>
      <marquee direction="left">
        <h1
          style={{
            backgroundImage: "linear-gradient(to left, red, blue, pink)",
            textAlign: "center",
            color: "white",
          }}
        >
          WELCOME BACK TO LOGIN PAGE!
        </h1>
      </marquee>

      <Link
        href="/"
        style={{
          textDecoration: "none",
          fontSize: "20px",
          color: "blue",
          marginLeft: "10vh",
        }}
      >
        <IoMdHome /> Home
      </Link>

      <form
        onSubmit={handleLogin}
        className="card"
        style={{
          marginLeft: "60rem",
          width: "32rem",
          height: "38rem",
          padding: "30px",
          marginTop: "5rem",
          boxShadow: "0px 0px 10px 4px #ccc",
          borderRadius: "0px",
          position: "absolute",
          background: "transparent",
          border: "none",
        }}
      >
        <h4
          className="text-center"
          style={{
            padding: "12px",
            borderRadius: "0px",
            boxShadow: "0px 0px 5px 3px #fff",
            marginTop: "15px",
            fontSize: "18px",
          }}
        >
          Login Page
        </h4>
        <br />
        <label>
          Email:
          <input
            type="text"
            onKeyUp={(e)=> Error1(e.target.value)}
            ref={emRef}
            className="form-control"
            placeholder="Enter Email"
            style={{
              padding: "12px",
              borderRadius: "25px",
              boxShadow: "0px 0px 5px 3px #fff",
              background: "none",
            }}
          />
          {err1 ? <span className="text-danger">Error email</span> : null}
        </label>
        <br />
        <label>
          Password:
          <input
            type="password"
            placeholder="Enter Password"
            ref={passRef}
            onKeyUp={(e)=> Error2(e.target.value)}
            className="form-control"
            style={{
              padding: "12px",
              borderRadius: "25px",
              boxShadow: "0px 0px 5px 3px #fff",
              background: "none",
            }}
          />
          {err2 ? <span className="text-danger">Error password</span> : null}
        </label>
        <br />
        <label>
          Select Role:
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="form-control"
            style={{
              padding: "12px",
              borderRadius: "25px",
              boxShadow: "0px 0px 5px 3px #fff",
              background: "none",
              cursor: "pointer"
            }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <br />
        <button
          type="submit"
          className="form-control"
          style={{
            padding: "12px",
            borderRadius: "0px",
            boxShadow: "0px 0px 5px 3px #fff",
            marginTop: "15px",
            fontSize: "18px",
            fontWeight: "bold",
            background: "transparent",
            border: "none",
          }}
        >
          Login
        </button>
        <div style={{display: 'flex', margin: 'auto'}}>
          I have not any Square Account? 
          <hr/>
          <Link href="/register" style={{ fontSize: "20px", color: "blue", marginLeft: "7vh", marginTop: "20px" }} > Register</Link>
        </div>
      </form>

      <div style={{ marginTop: "25rem", position: "absolute", marginLeft: "50px" }}>
        <h2>Welcome Back!</h2>
        <br />
        <p>
          Here! Please login for authorized security purpose. Fill in both fields and choose your
          role.
        </p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default LoginPage;
