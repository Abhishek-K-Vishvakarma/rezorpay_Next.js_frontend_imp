"use client";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/page";
import Link from "next/link";
const AdminDashboard = () => {
  const [message, setMessage] = useState("Loading...");
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const token = user?.data?.admin?.token;
  useEffect(() => {
    if (!token) return;
    const fetchDashboard = async () =>{
      try {
        const response = await fetch("http://localhost:7100/api/users",{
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
        const data = await response.json();
        console.log("Dashboard response:", data);
        setMessage(data.message);
        setData(data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setMessage(error.message || "Error occurred while fetching dashboard.");
      }
    };
    fetchDashboard();
  }, [token]);

  return (
    <div>
      <h2>{message}</h2>
      <br />
      {
        data.map((ele)=>{
          return<>
          <h3 key={ele}>Email : {ele.email}</h3>
          </>
        })
      }
      <br/>
      <Link href="/login">Login</Link>
    </div>
  );
};

export default AdminDashboard;
