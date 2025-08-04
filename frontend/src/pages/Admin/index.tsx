

import React from "react";

import { BarChart3, Users, MessageCircle, Lock } from "lucide-react";
const AdminDash = () => {
 
 
  return (
    <div>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-8 text-gray-800">Dashboard Overview</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Users" value="1,234" icon={<Users className="text-green-600" />} />
          <StatCard title="Total Questions" value="2,567" icon={<BarChart3 className="text-green-600" />} />
          <StatCard title="Total Answers" value="4,321" icon={<MessageCircle className="text-green-600" />} />
          <StatCard title="Closed Questions" value="345" icon={<Lock className="text-green-600" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Questions per Day</h2>
            <div className="h-64 flex items-center justify-center text-gray-400">
              [Chart Placeholder]
            </div>
          </div>


          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Top Contributors</h2>
            <ul className="space-y-3">
              <li className="text-gray-600">👤 John Doe</li>
              <li className="text-gray-600">👤 Jane Smith</li>
              <li className="text-gray-600">👤 Alice Johnson</li>
              <li className="text-gray-600">👤 Bob Lee</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};
const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
    <div className="text-4xl">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-semibold text-gray-800">{value}</h3>
    </div>
  </div>
);
export default AdminDash;
