import React, { useEffect, useState } from 'react';
import AdminContext from '../context/AdminContext'; 

const AdminState = (props) => {
  const [user, setUser] = useState(null);

  const getUser = async () => {
    try {
      const resp = await fetch("https://galyangpost.com/api/admin/getAdmin", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });
      const data = await resp.json();
      setUser(data);
      console.log("User data:", data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      getUser();
    }
    }
    , []);

    return (
    <AdminContext.Provider value={{ user, getUser }}>
      {props.children}
    </AdminContext.Provider>
  );
}

export default AdminState;