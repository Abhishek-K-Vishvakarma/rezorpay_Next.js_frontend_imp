"use client";
import { Badge, Container, Navbar } from "react-bootstrap";
import { useAuth } from "../auth/page";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import { AiOutlineDelete } from "react-icons/ai";
import { FaCheckCircle } from "react-icons/fa";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { BsCart4 } from "react-icons/bs";
import { useEffect, useState } from "react";
import { HiOutlineCheckBadge } from "react-icons/hi2";

const Addcart = () => {
  const { cart, delCart } = useAuth();
  const [sum, setSum] = useState();
  useEffect(()=>{
    let init = 0;
    const qua = cart.map((ele)=>{
      return ele.stock_quantity * ele.price;
    });
    const add = qua.reduce((a,b)=> a+b,init);
    setSum(add)
  },[cart])
  return (
    <div style={{ height: '100vh', background: 'url(https://img.freepik.com/free-photo/shopping-cart-black-background-with-copy-space_23-2148317906.jpg)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover'}}>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/" style={{ textDecoration: 'none', fontSize: '20px', color: 'white'}}><IoMdHome/> Home</Link>
          <Link href="/product" style={{ textDecoration: 'none', fontSize: '20px', color: 'white' }}>Products</Link>
          <p className="text-primary">Items In Cart <BsCart4 className="text-info" style={{ fontSize: '30px', marginTop: '10px'}}/>{' '}<Badge style={{marginTop: '-10px', position: 'absolute', marginLeft: '-22px'}}>{cart.length}</Badge></p>
          <h5 className="text-white">Cart data with specific quantity in the page!</h5>
        </Container>
      </Navbar>
      <br/>
      <br/>
      {
        cart.map((ele,ind)=>{
          return<>
          <div className="card mt-3" style={{width: '70rem', height: '34rem', padding: '20px', margin: 'auto', boxShadow: '0px 0px 10px #ccc', borderRadius: '0px'}}>
              <Badge style={{fontSize: '18px', width: '10rem'}}>#{ind}</Badge>
              <h5 className="text-center">Cart Data</h5>
              <hr/>
              <img src={ele.image} style={{ width: '150px', height: "150px" }} />
              <p>Product Name : {ele.name}</p>
              <p>Product Price : {ele.price}</p>
              <p>Quantity : {ele.stock_quantity}</p>
              <p>Description : {ele.description}</p>
              <p style={{margin: 'auto', marginTop: '-10rem'}}><b>Added to cart</b> <FaCheckCircle className="text-success"/></p>
              <hr/>
              <div style={{display: 'flex'}}>
                <button onClick={() => delCart(ele.id)} className="btn btn-danger" style={{ width: '10rem' }}><AiOutlineDelete /> Delete</button>
                <p style={{ marginLeft: 'auto', fontSize: '18px' }}><b>Cart Subtotal :</b> <MdOutlineCurrencyRupee />{ele.stock_quantity*ele.price}</p>
              </div>
          </div>
          </>
        })
      }
      <div className="card" style={{width: '20rem', height: '10rem', padding: '20px', marginTop: '-70rem', marginLeft: '20px', position: 'absolute'}}>
        <p><HiOutlineCheckBadge style={{fontSize: '25px', color: 'green'}}/></p>
        <hr/>
        <p className="text-center"><b>Subtotal : (price) </b> <MdOutlineCurrencyRupee />{sum}</p>
      </div>
    </div>
  )
};

export default Addcart;