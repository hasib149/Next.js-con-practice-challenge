import Image from "next/image";
import Link from "next/link";
import React from "react";

const DashboardSidebar = () => {
  return (
    <div className="w-50 bg-purple-400 h-screen py-8 px-3 fixed top-0 left-0">
      <Link href={"/"}>
        <Image
          src="https://images.unsplash.com/photo-1616804087352-0d82fc0c37bf?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="logo"
          className="w-15 h-15"
          width={15}
          height={15}
        ></Image>
      </Link>
      <div className="flex flex-col gap-2 mt-9">
        <Link href={"/dashboard/my-booking"}>My-Booking</Link>
        <Link href={"/dashboard/profile"}>My-Profile</Link>
      </div>
    </div>
  );
};

export default DashboardSidebar;
