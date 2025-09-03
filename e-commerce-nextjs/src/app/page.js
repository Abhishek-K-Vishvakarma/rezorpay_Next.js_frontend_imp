"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";
import { Container, Navbar, Offcanvas } from "react-bootstrap";
import { FaUsersGear } from "react-icons/fa6";
import { IoIosHome } from "react-icons/io";
import { FaUserCheck } from "react-icons/fa";
import { useAuth } from "./auth/page";
import { useEffect, useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { FaUserSlash } from "react-icons/fa6";

export default function Home(){
  const { user, getSubcategory } = useAuth();
  const [message, setMessage] = useState("Loading...");
  const [data, setData] = useState([]);
  const [show, setShow] = useState();
  const handleshow = ()=> setShow(true);
  const handleclose = () => setShow(false);
  const [category, setCategory] = useState([]);
  const [subcategory, setSubCategory] = useState([]);
  const [subdata, setSubData] = useState([]);
  useEffect(()=>{
    fetch("http://localhost:7100/api/get_category")
    .then(e=> e.json())
    .then((data)=>{
     setCategory(data.data);
    })
  }, []);

  useEffect(()=>{
    fetch("http://localhost:7100/api/get_subcategory")
      .then(e => e.json())
      .then((data) => {
        setSubCategory(data.data);
      })
  },[]);
  const token = user?.data?.user?.token;
  useEffect(() => {
    if (!token) return;
    const fetchDashboard = async () => {
      try {
        const response = await fetch("http://localhost:7100/api/profile",{
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to fetch dashboard");
        }
        setMessage(data.message);
        setData(data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setMessage(error.message || "Error occurred while fetching dashboard.");
      }
    };
    fetchDashboard();
  }, [token]);


  const sendDatas = (id)=>{
     const finds = subcategory.filter((u)=>{
      return u.category_id === id;
     });
     setTimeout(()=>{
       getSubcategory([...finds]);
       window.location.href="/subcategory";
     },2000);
     console.log(finds);
  }
  console.log(category);
  return (
    <div>
      {
        user === undefined 
        ?
        <div>
        <h2 className="text-center mt-5">Welcome to quest page!</h2>
        <p className="text-center mt-5">Please login here to access your secure account!
          <br/><br/>
              Login here... <Link href="/login">Login</Link>
        </p>
        <br/>
        
        </div>
        :
          <div style={{ background: "url(https://www.cabnetsol.com.au/wp-content/uploads/2017/06/homepage-background.jpg)", height: '100vh', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
            <Navbar style={{ background: "#6096ba", padding: '15px' }}>
              <Container>
                <Link href="/" style={{ textDecoration: 'none', fontSize: '20px', color: '#fff' }}><IoIosHome /> Home</Link>
                <Link href="/getpayment" style={{ textDecoration: 'none', fontSize: '20px', color: '#fff' }}>PaymentInvoice</Link>
                <button onMouseOver={handleshow} style={{ background: 'none', border: 'none', color: 'white', fontSize: '20px' }}><FaRegUserCircle /> Profile</button>
              </Container>
            </Navbar>
            <Offcanvas show={show} onHide={handleclose} style={{ height: '25rem', marginLeft: "70.5rem", marginTop: '35px', padding: '20px' }}>
              <h3 className="text-center text-success">User Profile
                <hr />
              </h3>
              <br />
              <h5>Name : {user?.data?.user?.name}</h5>
              <h5>Email : {user?.data?.user?.email}</h5>
              <Link href="/register" style={{ textDecoration: 'none', fontSize: '20px', color: '#f55' }} className="mt-2"><FaUsersGear /> Register</Link>
              {user === undefined ? <Link href="/login" style={{ textDecoration: 'none', fontSize: '20px', color: '#f66' }} className="mt-3"><FaUserCheck /> Login</Link> : <Link href="/logout" style={{ textDecoration: 'none', fontSize: '20px', color: '#f66' }} className="mt-3"><FaUserSlash /> Logout</Link>}
              
            </Offcanvas>
            <h2>{message}</h2>
            <br />
            <div style={{ color: 'white', marginTop: '300px', textAlign: 'center' }}>
              <br />
              <h3>Welcome to home page!</h3>
              <br />
              <p>Please! access category and gets various types Product in this Product Services System</p>
            </div>
          </div>
      }
      <br /><br />
      <br />
      <br/><br/>
      {
        category.map((ele)=>{
          return <>
            <div key={ele.id} className="card" style={{width: "22rem", padding: '15px', height: '18rem', marginLeft: '70px', display: 'inline-block', boxShadow: '0px 0px 10px #ccc', fontSize: '20px'}}>
              <td>
                <button onClick={() => sendDatas(ele.id)} style={{background: 'none', border: 'none'}}>
                  <img src={ele.image} style={{ width: '150px', height: '150px', marginLeft: '60px', marginTop: '20px'}} /><br/><br/>
                  <p><strong>Category Name : </strong>{ele.name}</p>
                </button>
              </td>
            </div>
          </>
        })
      }
    </div>
  );
}
