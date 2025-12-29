import DashboardSidebar from "@/components/shered/DashboardSidebar";
import React from "react";

const layout = ({ children }) => {
  return (
    <div className="flex gap-5">
      <DashboardSidebar></DashboardSidebar>
      <div className="ml-50 ">{children}</div>
    </div>
  );
};

export default layout;
