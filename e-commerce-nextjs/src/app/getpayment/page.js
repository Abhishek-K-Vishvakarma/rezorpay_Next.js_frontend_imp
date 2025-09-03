"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Container, Navbar } from "react-bootstrap";
import { IoMdHome } from "react-icons/io";

const GetPayment = () => {
  const [payments, setPayments] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7100/api/get_payment")
      .then(e => e.json())
      .then((data) => {
        console.log(data);
        setPayments(data.allpay);
        setProducts(data.allpay.products);
      })
  }, []);
  return (
    <div style={{ height: '100vh', background: "url(https://media.licdn.com/dms/image/v2/D5612AQFccVJtWnJY7w/article-cover_image-shrink_720_1280/B56ZaRYWxQHAAM-/0/1746195803842?e=2147483647&v=beta&t=ztwbnqxB3V0fhaljmnl8szQNKk1mdlKbKuoSP_F3Bfs)", backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover', position: 'relative'}}>
      <Navbar className="bg-dark p-3" style={{position: 'sticky', top: '0px', zIndex: '1000'}}>
        <Container>
          <Link href="/"style={{ textDecoration: "none", fontSize: "20px", color: "white" }}><IoMdHome /> Home</Link>
          <h4 className="text-white">Payment Invoice</h4>
        </Container>
      </Navbar>
      {
        payments.map((ele, ind) => {
          return <div className="card mt-3 p-5 m-3" style={{ boxShadow: '-2px 2px 5px 2px blue', position:'relative', width: '65rem', height: '25rem', left: '25rem'}}>
            <Badge style={{width: '10rem', fontSize: '20px', marginTop:'10px', color: 'yellow', boxShadow: '-2px 2px 5px 1px blue'}} className="bg-secondary">{ind+1}</Badge>
            <br/><br/>
            <p><b>Customer Name </b> : {ele.name}</p>
            <p><b>Transaction ID</b> : {ele.transaction_id}</p>
            <p><b>Customer ID</b> : {ele.user_id}</p>
            <p><b>Transaction ID</b> : {ele.payment_status}</p>
            {
              ele.products.map((ele)=>{
                return<>
                <div className="card" style={{position: 'absolute', left: '35rem', padding: '25px', zIndex: '900', height: '22rem', boxShadow: '-2px 2px 5px blue', top: '22px'}}>
                    <p><img style={{ width: '150px', height: '150px', marginLeft: '50px'}} src={ele.product_image}/></p>
                    <p><b>Product Name</b> : {ele.product_name}</p>
                    <p><b>Amount</b> : ₹ {ele.price}</p>
                    <p><b>Stock Quantity</b> : {ele.stock_quantity}</p>
                    <p><b>Product Name</b> : {ele.product_name}</p>
                </div>
                </>
              })
            }
            <p style={{ display: 'flex' }}><b>Payment-Method</b> : {ele.payment_method} <img style={{ width: '120px', marginTop: '-8px' }} src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-7IH0VPsfmHwYVxNapdCiwGNUK8rWk4JBuE9usOoZiHn_h7osooUNzmnGZJaCjvwn52LM9AoZi_DKpLQxzl270uLNS86RBNSktG907Fyt5WSob0C2iASq9r3sSUBv1zecOdaAeVNbcu_AYIO-b_4ZHtQmuDLMJmCYEX6-r5OzNtqT6f2fbttEZMiUMfs/s740/razorpay.png" /></p>
          </div>
        })
      }
    </div>
  )
};

export default GetPayment;