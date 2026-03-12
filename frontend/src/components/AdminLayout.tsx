import React, { type PropsWithChildren } from 'react'
import AdminSidebar from './AdminSidebar'

const AdminLayout = ({children}: PropsWithChildren) => {
  return (
    <div className="h-screen flex flex-col">
      

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64   bg-white border-r border-gray-200">
          <AdminSidebar />
        </aside>

        <main className="flex-1 overflow-y-auto bg-gray-50 p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
