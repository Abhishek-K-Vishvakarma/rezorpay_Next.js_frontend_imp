"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import { useAuth } from "../auth/page";
import { FaGooglePay } from "react-icons/fa6";
import { LuReceiptIndianRupee } from "react-icons/lu";
import { FaAmazonPay } from "react-icons/fa";
import { FaAddressCard } from "react-icons/fa";

const Payment = () => {
  const { pay } = useAuth();
  const pay_method_ref = useRef();
  const pay_date_ref = useRef();
  const pay_price_ref = useRef();
  const pay_order_id = useRef();
  const [data, setData] = useState([]);
  const [method, setMethod] = useState("");
  useEffect(() => {
    fetch("http://localhost:7100/api/get_order")
      .then(e => e.json())
      .then((data) => {
        setData(data.data);
        console.log(data.data);
      });
  }, []);

  const sort = data.sort((a,b)=> {return b.id-a.id});
  const ids = sort[0]?.id;

  const handelOrder = async (e) => {
    e.preventDefault();
    const obj = {
      order_id: Number(pay_order_id.current.value),
      amount: Number(pay_price_ref.current.value),
      payment_method: pay_method_ref.current.value,
      payment_date: pay_date_ref.current.value
    }
    try {
      const response = await fetch("http://localhost:7100/api/payment",{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(obj)
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message);
      } else {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error("Server error", error);
    }
  }
  console.log("Product data for Payment :", pay);
  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{ textDecoration: 'none', fontSize: '20px' }}>Admin</Link>
          <h4 className="text-white">Please make order with payment page!</h4>
        </Container>
      </Navbar>
      <br /><br /><br />
      <form onSubmit={handelOrder} className="container card" style={{ width: '35rem', height: '30rem', padding: '25px', border: 'none' }}><br />
        <h4 className="text-center" style={{ padding: '15px', fontSize: '20px', background: 'red', color: 'white' }}>Make a order</h4><br /><br />
        <label>
          Order Id:
          <input type="text" value={ids} className="form-control" ref={pay_order_id} style={{ padding: '10px', fontSize: '20px' }} />
        </label>
        <br /><br />
        <label>
          Payment Method:
          <input type="text" value={method} className="form-control" ref={pay_method_ref} style={{ padding: '10px', fontSize: '20px' }} />
        </label>
        <br /><br />
        <label>
          Price :
          <input type="text" className="form-control" value={pay.price} ref={pay_price_ref} style={{ padding: '10px', fontSize: '20px' }} />
        </label>
        <br /><br />
        <label>
          <input type="date" className="form-control" ref={pay_date_ref} style={{ padding: '10px', fontSize: '20px' }} />
        </label>
        <br /><br />
        <button type="submit" style={{ padding: '10px', fontSize: '20px', borderRadius: '0px', background: 'navy', color: 'white' }}>Order now</button>
      </form>
      <div className="card" style={{width: '30rem', height: '19rem', padding: '25px', marginLeft: '66%', marginTop: '-120px'}}>
        <h4 className="text-center">Payment method</h4>
        <hr/>
        <div className="row" style={{marginLeft: '100px'}}>
        <div className="col-4">
            <p style={{ fontSize: '50px' }}>
              <button onClick={()=> setMethod("GPay")}>
                <FaGooglePay />
              </button>
            </p>
        </div>
          <div className="col-4">
            <p style={{ fontSize: '50px' }}>
              <button onClick={() => setMethod("AmazonPay")}>
                <FaAmazonPay />
             </button>
            </p>
          </div>
        </div>
        <div className="row" style={{ marginLeft: '100px' }}>
          <div className="col-4">
            <p style={{ fontSize: '50px' }}>
              <button onClick={() => setMethod("Cash")}>
                <LuReceiptIndianRupee />
              </button>
            </p>
          </div>
          <div className="col-4">
            <p style={{ fontSize: '50px' }}>
              <button onClick={() => setMethod("Card")}>
                <FaAddressCard />
              </button>
            </p>
          </div>
        </div>
      </div>
      <div className="card" style={{width: '35rem', padding: '50px', marginTop: '-40rem', marginLeft: '100px'}}>
        <img src={pay?.image} style={{width: '120px', height: '120px'}}/>
        <p>{pay?.name}</p>
        <p>{pay?.price}</p>
        <p>{pay?.description}</p>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Payment;