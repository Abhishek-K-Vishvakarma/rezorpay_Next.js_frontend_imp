"use client";
import { Badge, Container, Navbar } from "react-bootstrap";
import { useAuth } from "../auth/page";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import { useEffect, useState } from "react";
const Subcategory = ()=>{
  const { sub, getProduct } = useAuth();
  const [data, setData] = useState([]);
  console.log("Sub :", sub);
  
  useEffect(() => {
    fetch("http://localhost:7100/api/get_product")
      .then(e => e.json())
      .then((data) => {
        setData(data.data);
        console.log(data);
      })
  }, []);
  
  const sendProduct = (id)=>{
      const finds = data.filter((u)=>{
        return u.subcategory_id === id;
      })
     console.log(finds);
     setTimeout(()=>{
      window.location.href="/product";
       getProduct(finds);
     },2000);
  }
  return(
    <div style={{ height: '100vh',background: "url(https://t3.ftcdn.net/jpg/05/69/26/10/360_F_569261029_71L0qkdQoIAhyiVt6z9yJoFP3CFhmlvX.jpg)", backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover'}}>
      <Navbar className="bg-dark p-3">
        <Container>
         <Link href="/" style={{textDecoration: 'none', fontSize: '20px'}}><IoMdHome/> Home</Link>
        </Container>
      </Navbar>
      <br/>
      {
        sub.map((ele, ind)=>{
          return<>
          <div className="card" style={{width: '28rem', height: '22rem', margin: '40px', display: 'inline-block', 
            padding: '50px', borderRadius: '0px'
            ,boxShadow: '0px 0px 10px #ccc'}}>
            <Badge>{ind}</Badge>
            <hr/>
              <img src={ele.image} style={{ width: '110px', height: '110px' }} /><br /><br />
            <h5>Subcategory Name : {ele.name}</h5><br/>
            <button onClick={()=> sendProduct(ele.id)} className="btn btn-warning">Product</button>
          </div>
          </>
        })
      }
    </div>
  )
};
export default Subcategory;