import { button } from "framer-motion/client";
import React from "react";
import { useAuth } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import axios from "axios";

const Setting = () => {
  const { isAuthenticated, logout,user } = useAuth();

  const deleteAccount = async (e) =>{
    // console.log(user);
    let uid=user._id;
    if(!confirm("Are you sure You want to delete you account")){
      alert("your account is not deleted");
      return;
    }
    try {
       let response = await axios.delete("http://localhost:5000/api/deleteaccount", {
          data: { uid } 
       });

       alert(response.data.msg);
       logout();
    } catch (error) {
      alert(error);
    }
}
  return (
    <>
      {isAuthenticated && (
        <button
          className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 transition"
          onClick={logout}
        >
          Logout
        </button>
      )}
      {isAuthenticated && (
      <NavLink to="/profile">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition ml-4">
          Profile
        </button>
      </NavLink>
      )}

      {isAuthenticated && (
      <NavLink to="/updatepassword">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition ml-4">
          Change Password
        </button>
      </NavLink>
      )}
      {isAuthenticated && (
      
        <button
        onClick={deleteAccount}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition ml-4">
          Delete Account 
        </button>
    
      )}
    </>
  );
};

export default Setting;
