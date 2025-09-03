"use client";
import { createContext, useEffect, useState } from "react";
import { useContext } from "react";
const AuthContext = createContext();
const Authentication = ({children}) => {
  const [user, setUser] = useState();
  const [em, setEm] = useState();
  const [sub, setSub] = useState([]);
  const [pro, setPro] = useState([]);
  const [cart, setCart] = useState([]);
  const [pay, setPay] = useState([]);

  useEffect(()=>{
   let user_data = localStorage.getItem("user");
   if(user_data){
      setUser(JSON.parse(user_data));
      console.log("Login From Auth", user_data);
   };
   let em_data = localStorage.getItem("email");
   if(em_data){
      setEm(JSON.parse(em_data));
      console.log("Email from Auth :", em_data);
   };

   let sub_data = localStorage.getItem("sub");
   if(sub_data){
      setSub(JSON.parse(sub_data));
      console.log("Subcategory data from Auth", sub_data);
   };

    let pro_data = localStorage.getItem("pro");
    if (pro_data) {
      setPro(JSON.parse(pro_data));
      console.log("Product data from Auth", pro_data);
    };

    let cart_data = localStorage.getItem("cart");
    if (cart_data) {
      setCart(JSON.parse(cart_data));
      console.log("Cart data from Auth", cart_data);
    }

    let pay_data = localStorage.getItem("product");
    if (pay_data) {
      setPay(JSON.parse(pay_data));
      console.log("Product data from Auth", pay_data);
    }
  },[]);
  const login = (data)=>{
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
  };

  const logout = ()=>{
    localStorage.removeItem("user");
    setUser(null);
  };
  
  const Emails = (em)=>{
    localStorage.setItem("email", JSON.stringify(em));
    setEm(em);
  };

  const getSubcategory = (data)=>{
    localStorage.setItem("sub", JSON.stringify([...data]));
    setSub([...data]);
  };

  const getProduct = (data) => {
    localStorage.setItem("pro", JSON.stringify([...data]));
    setPro([...data]);
  }

  const getCart = (data) =>{
    setCart((ele)=>{
      const all = [...ele, data];
      localStorage.setItem("cart", JSON.stringify(all));
    });
  }

  const delCart = (id)=>{
      if(window.confirm("Add to cart data deleted Are you sure!")){
        let del = cart.filter(u => u.id !== id);
        localStorage.setItem("cart", JSON.stringify(del));
        setCart(del);
      };    
  }
 
  const Authproduct = (data)=>{
    localStorage.setItem("product", JSON.stringify(data));
    setPay(data);
  }

  return (
    <div>
      <AuthContext.Provider value={{ login, user, logout, Emails, em, getSubcategory, sub, getProduct, pro, getCart, cart, delCart, Authproduct, pay}}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}
export const useAuth = ()=> useContext(AuthContext);
export default Authentication;
