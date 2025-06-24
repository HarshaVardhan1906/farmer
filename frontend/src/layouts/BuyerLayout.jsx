import React from "react";
import BuyerHeader from "../components/buyerHeader.jsx";
import { Outlet } from "react-router-dom";

const BuyerLayout = () => {
  return (
    <>
      <BuyerHeader />
      <Outlet />
    </>
  );
};

export default BuyerLayout;
