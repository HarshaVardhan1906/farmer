import React from "react";
import Navbar from "../components/Navbar.jsx";
import { Outlet } from "react-router-dom";

const FarmerLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default FarmerLayout;
