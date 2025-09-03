"use client";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/page";
import Link from "next/link";
import { Badge, Collapse, Container, Dropdown, DropdownHeader, DropdownItem, DropdownMenu, DropdownToggle, Navbar, Offcanvas } from "react-bootstrap";
import { MdOutlineSettingsSuggest } from "react-icons/md";
import { LuLogOut } from "react-icons/lu";
import { RiShieldUserFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import { TbCategoryPlus } from "react-icons/tb";
import { MdOutlineDataset } from "react-icons/md";
import { FaRegUserCircle } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
const AdminDashboard = () => {
  const [message, setMessage] = useState("Loading...");
  const [message1, setMessage1] = useState("Loading...");
  const [data, setData] = useState([]);
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const close = () => setShow(false);
  const open = () => setShow(true);
  const [opens, setOpens] = useState(false);
  const token = user?.data?.admin?.token;
  const [msg, setMsg] = useState(false);
  const [msg1, setMsg1] = useState(false);

  const [category, setCategory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7100/api/get_category")
      .then(e => e.json())
      .then((data) => {
        setCategory(data.data);
        console.log(data.data);
      })
  }, []);

  useEffect(() => {
    fetch("http://localhost:7100/api/get_subcategory")
      .then(e => e.json())
      .then((data) => {
        setSubcategory(data.data);
        console.log(data.data);
      })
  }, []);

  useEffect(() => {
    fetch("http://localhost:7100/api/get_product")
      .then(e => e.json())
      .then((data) => {
        setProduct(data.data);
        console.log(data.data);
      })
  }, []);

  useEffect(() => {
    if (!token) return;
    const fetchDashboard = async () => {
      try {
        const response = await fetch("http://localhost:7100/api/dashboard", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${ token }`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to fetch dashboard");
        }
        const data = await response.json();
        console.log("Dashboard response:", data);
        setMsg(true);
        setTimeout(() => {
          setMsg(false);
        }, 2000);
        setMessage(data.message);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setMessage(error.message || "Error occurred while fetching dashboard.");
      }
    };
    fetchDashboard();
  }, [token]);

  // Users getting by Admin...
  useEffect(() => {
    if (!token) return;
    const fetchDashboard = async () => {
      try {
        const response = await fetch("http://localhost:7100/api/users", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${ token }`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        console.log("Users in Admin response:", data);  
        setData(data);
        setMsg1(true);
        setTimeout(() => {
          setMsg1(false);
        }, 2000);
        setMessage1(data.message);
        console.log(data)
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setMessage1(error.message || "Error occurred while fetching dashboard.");
      }
    };
    fetchDashboard();
  }, [token]);
  return (
    <div style={{ position: 'relative', background: "url(https://media.istockphoto.com/id/2096801490/photo/business-administrator-in-action-concept-of-human-resources-business-planning-and.jpg?s=612x612&w=0&k=20&c=mWG3Eq03Cx7mhAXrV5KcSeTDGnFf4e8YQaF1uenykL4=)", backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover', height: '100vh' }}>
      <Navbar className="bg-dark p-3">
        <Container>
          <Dropdown className="bg-success">
            <DropdownToggle> <TbCategoryPlus /> Category <Badge className="bg-dark">{category.length}</Badge></DropdownToggle>
            <DropdownMenu>
              <DropdownItem>
                <Link href="/admincategory" style={{ textDecoration: 'none', fontSize: '20px' }}> Category </Link><br/><hr/>
                <Link href="/admingetcategory" style={{ textDecoration: 'none', fontSize: '20px' }}> GetCategory </Link>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Dropdown className="bg-success">
            <DropdownToggle> <MdOutlineDataset /> Subcategory <Badge className="bg-dark">{subcategory.length}</Badge></DropdownToggle>
            <DropdownMenu>
              <DropdownItem>
                <Link href="/adminsubcategory" style={{ textDecoration: 'none', fontSize: '20px' }}> Subcategory</Link><br /><hr />
                <Link href="/admingetsubcategory" style={{ textDecoration: 'none', fontSize: '20px' }}> GetSubcategory </Link>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Dropdown className="bg-success">
            <DropdownToggle> <MdOutlineDataset /> Product <Badge className="bg-dark">{product.length}</Badge></DropdownToggle>
            <DropdownMenu>
              <DropdownItem>
                <Link href="/adminproduct" style={{ textDecoration: 'none', fontSize: '20px' }}> Product</Link><br /><hr />
                <Link href="/admingetproduct" style={{ textDecoration: 'none', fontSize: '20px' }}> GetProduct </Link>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <button onMouseOver={open} style={{ background: 'none', color: 'blue', border: 'none', fontSize: '20px' }}><FaRegUserCircle /> Profile</button>
        </Container>
      </Navbar>
      <Offcanvas show={show} onHide={close} style={{ height: '20rem', padding: "20px", marginLeft: '72rem', marginTop: '50px' }}>
        <h3 className="text-center">ADMIN PROFILE<RiShieldUserFill style={{color: 'green', fontSize: '50px'}}/><hr/>
        </h3>
        <br />
        <h5>{message}</h5>
        <br />
        <h3>{msg1}</h3>
        <br/>
        <button onClick={()=> setOpens(!opens)} style={{ background: 'none', color: 'blue', border: 'none', fontSize: '20px'}}><MdOutlineSettingsSuggest /> Settings</button>
        <Collapse in={opens}>
          <Link href="/logout" style={{ textDecoration: 'none', fontSize: '20px', boxShadow: '0px 0px 10px #ccc', marginTop: '20px'}}><LuLogOut/> Logout</Link>
        </Collapse>
      </Offcanvas>
      <div>
        {msg ? < h2 style={{ left: '45rem', color: 'white', marginTop: '22rem', position: 'absolute' }}> {message}</h2> : null}
      </div>
      <br />
      {
        data.map((ele, ind) => {
          return <>
            <div className="card" style={{width: '27rem', padding: '22px', borderRadius: '0px', boxShadow: '0px 0px 10px 2px blue', margin: '20px', display: 'inline-block'}}>
              <Badge className="bg-info p-3" style={{width: '66px', height: '58px', marginLeft: '23.5rem', marginTop: '-40px', borderRadius: '50%', boxShadow: '0px 0px 10px pink', position: 'absolute', fontSize: '15px'}}>{ele.role} {ind}</Badge>
              <FaUser style={{fontSize: '32px'}}/>
              <hr/>
              <h4>Role : {ele.role}</h4>
              <h4 key={ind}>User-ID : {ele.id}</h4>
              <h4>User-Name : {ele.name}</h4>
              <h4>User-Email : {ele.email}</h4>
            </div>
          </>
        })
      }
      <ToastContainer/>
    </div>
  );
};
export default AdminDashboard;
