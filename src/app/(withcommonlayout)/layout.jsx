import Footer from "@/components/shered/Footer";
import Navbar from "@/components/shered/Navbar";
import React from "react";

const layout = ({ children }) => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="min-h-[90vh]"> {children}</div>
      <Footer></Footer>
    </div>
  );
};

export default layout;
