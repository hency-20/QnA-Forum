import React from "react";
import type { PropsWithChildren } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "./Header";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-4 overflow-auto bg-gray-50">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
