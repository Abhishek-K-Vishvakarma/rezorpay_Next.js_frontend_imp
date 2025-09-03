'use client';
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { toast } from "react-toastify";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
const GetProduct = () => {
  const [product, setProduct] = useState([]);
  const [nm, setNm] = useState();
  const [price, setPrice] = useState()
  const [qua, setQua] = useState();
  const [des, setDes] = useState()
  const [ids, setIds] = useState("");
  useEffect(() => {
    fetch("http://localhost:7100/api/get_product")
      .then(e => e.json())
      .then((data) => {
        setProduct(data.data);
        console.log(data.data);
      })
  }, []);

    const handleProduct = async (id) => {
      if(window.confirm("Are  you sure to delete product!")){
        try {
          const response = await fetch(`http://localhost:7100/api/del_product/${ id }`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
          });
          const data = await response.json();
          if (!response.ok) {
            toast.error(data.message);
          } else {
            toast.success(data.message);
          }
          setProduct(product.filter(u => u.id !== id));
          console.log(data);
        } catch (error) {
          toast.error("Server error", error);
        }
      }
    }
  
  const HandleEditProduct = async (e) => {
    e.preventDefault();
    const obj = {
      name : nm,
      price : price,
      stock_quantity : qua,
      description: des
    }
    try {
      const response = await fetch(`http://localhost:7100/api/put_product/${ids}`,{
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message);
      } else {
        toast.success(data.message);
      }
      window.location.reload();
      console.log(data);
    } catch (error) {
      toast.error("Server error", error);
    }
  }


  const handleEditProduct = (id)=>{
     const finds = product.find(u=> u.id == id);
     console.log(finds.id)
     setIds(finds.id);
     if(finds){
        setNm(finds.name);
        setPrice(finds.price);
        setQua(finds.stock_quantity);
        setDes(finds.description);
     }
  }

  return (
    <div>
      <Navbar className="bg-dark p-3">
        <Container>
          <Link href="/admin" style={{textDecoration: 'none', fontSize: '20px', color: 'white'}}>Admin</Link>
        </Container>
      </Navbar>
      <br/><br/>
      {
        product.map((ele) => {
          return <>
            <div className="container card" style={{padding: '35px', boxShadow: '0px 0px 10px #ccc', fontSize: '19px', marginTop: '20px'}}>
              <td><img src={ele.image} style={{width: "100px", height: '100px'}}/></td>
              <br/>
              <p><b>Product Name :</b> {ele.name}</p>
              <p><b>Product Price :</b> ₹{ele.price}</p>
              <p><b>Product Quantity :</b> {ele.stock_quantity}</p>
              <p><b>Product Description :</b> {ele.description}</p>
              <td>
                <button className="btn btn-danger" onClick={() => handleProduct(ele.id)}><AiOutlineDelete /> Delete</button>{' '}
                <button className="btn btn-primary" onClick={() => handleEditProduct(ele.id)}><CiEdit/> Edit</button>
              </td>
            </div>
          </>
        })
      }
      <div>
        {
          nm
          ?
            <form onSubmit={HandleEditProduct} className="card" style={{ width: '30rem', padding: '20px', marginTop: '-50rem', marginLeft: '50rem', boxShadow: '0px 0px 10px #ccc', position: 'fixed'}}>
              <h4 className="text-center">Product Update
                <hr/>
              </h4>
              <label>
                Edit Product Name:
                <input type="text" value={nm} onChange={(e) => setNm(e.target.value)} className="form-control" style={{ padding: '10px', fontSize: '18px'}}/>
              </label><br />
              <label>
                Edit Product Price:
                <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="form-control" style={{ padding: '10px', fontSize: '18px' }} />
              </label><br />
              <label>
                Edit Product Quantity:
                <input type="text" value={qua} onChange={(e) => setQua(e.target.value)} className="form-control" style={{ padding: '10px', fontSize: '18px' }} />
              </label><br />
              <label>
                Edit Product Description:
                <input type="text" value={des} onChange={(e) => setDes(e.target.value)} className="form-control" style={{  padding: '10px', fontSize: '18px' }} />
              </label><br />
              <button type="submit" className="form-control btn btn-success" style={{ boxShadow: '0px 0px 10px #999', padding: '10px', fontSize: '18px' }}>Save Changes</button>
            </form>
            :
            null
        }
      </div>
    </div>
  )
};

export default GetProduct;