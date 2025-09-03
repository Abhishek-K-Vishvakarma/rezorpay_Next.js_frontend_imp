"use client";
import React, { useEffect, useState } from "react";
import { Navbar, Container, Badge } from "react-bootstrap";
import { IoMdHome } from "react-icons/io";
import Link from "next/link";
import { useAuth } from "../auth/page";

const Product = () => {
  const { pro, getCart, user } = useAuth();
  const userId = user?.data?.user?.user_id;
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7100/api/get_product")
      .then((e) => e.json())
      .then((data) => {
        setProduct(data.data);
        console.log("Product", data.data);
      });
  }, []);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) {
        resolve(true); // Script already loaded
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const SendPaydata = async (product) => {
    const total_amount = product.price;
    const payment_method = "razorpay";

    const res = await fetch("http://localhost:7100/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        total_amount,
        payment_method,
      }),
    });

    const data = await res.json();

    if (!data.order?.razorpayOrder?.id) {
      alert("❌ Failed to create Razorpay order");
      return;
    }

    const { razorpayOrder, order_id, order_number } = data.order;

    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      alert("❌ Razorpay SDK failed to load.");
      return;
    }

    const options = {
      key: "rzp_test_FE86JzZemMqZ97",
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      name: "Acme Corp",
      description: "Product Payment",
      image: "https://example.com/your_logo",
      order_id: razorpayOrder.id,
      handler: async function (response) {
        const paymentData = {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          user_id: userId,
          order_id: order_id,
          amount: product.price,
          payment_method: "razorpay",
        };

        try {
          const verifyRes = await fetch("http://localhost:7100/api/payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(paymentData),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.payment_details) {
            alert("✅ Payment successful and stored!");
            console.log("Payment stored:", verifyData);
          } else {
            alert("⚠️ Payment verification failed");
            console.error("Payment verification response:", verifyData);
          }
        } catch (err) {
          alert("❌ Payment saving failed");
          console.error("Payment saving error:", err);
        }
      },
      prefill: {
        name: "Peter Parker",
        email: "peter@example.com",
        contact: "9000090000",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const SendcartData = (ele) => {
    getCart(ele);
    window.location.href = "/cart";
  };

  const handleBuyNow = (prod) => () => SendPaydata(prod);

  return (
    <div
      style={{
        background:
          "url(https://png.pngtree.com/thumb_back/fh260/background/20210806/pngtree-3d-rendering-geometric-three-dimensional-space-product-display-booth-background-image_758177.jpg)",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        paddingBottom: "50px",
      }}
    >
      <Navbar className="bg-dark p-3">
        <Container>
          <Link
            href="/"
            style={{ textDecoration: "none", fontSize: "20px", color: "white" }}
          >
            <IoMdHome /> Home
          </Link>
          <Link
            href="/cart"
            style={{ textDecoration: "none", fontSize: "20px", color: "white" }}
          >
            Add-To-Cart
          </Link>
        </Container>
      </Navbar>
      <h2 className="text-center text-danger">Welcome! to Product Page :)</h2>
      {product.map((ele, ind) => (
        <div
          key={ele.id}
          className="card"
          style={{
            width: "30rem",
            height: "34rem",
            padding: "30px",
            margin: "20px",
            display: "inline-block",
            borderRadius: "0px",
            boxShadow: "0px 0px 10px #ccc",
          }}
        >
          <Badge>#{ind + 1}</Badge>
          <hr />
          <img
            src={ele.image}
            alt="product"
            style={{
              width: "180px",
              height: "180px",
              marginLeft: "105px",
            }}
          />
          <br />
          <br />
          <p>
            <b>Product Name:</b> {ele.name}
          </p>
          <p>
            <b>Price:</b> ₹{ele.price}
          </p>
          <p>
            <b>Stock:</b> {ele.stock_quantity}
          </p>
          <p>
            <b>Description:</b> {ele.description}
          </p>
          <br />
          <button
            onClick={handleBuyNow(ele)}
            style={{ background: "yellow", border: "none", padding: "3px 15px" }}
          >
            Buy Now
          </button>
          &nbsp;&nbsp;
          <button
            onClick={() => SendcartData(ele)}
            style={{ background: "orange", border: "none", padding: "3px 15px" }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Product;
