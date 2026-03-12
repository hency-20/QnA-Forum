import React from "react";
import type { PropsWithChildren } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "./Header";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="h-screen flex flex-col">
      <div className="sticky top-0 z-10 bg-white shadow">
        <Header />
      </div>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64   bg-white border-r border-gray-200">
          <Sidebar />
        </aside>

        <main className="flex-1 overflow-y-auto bg-gray-50 p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
