import React from "react";
import { BarChart3, Users, MessageCircle, Lock, Loader } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { adminDashboard } from "@/api/admin.api";
import StateCard from "@/components/StateCard";
const AdminDash = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: adminDashboard,
  });
  if (isLoading) return <Loader></Loader>;
  if (isError) return <div>Failed to Load Dashboard</div>;

  const {
    totalUsers,
    totalQuestions,
    totalAnswers,
    closedQuestions,
    recentUsers,
  } = data!;
  return (
    <div>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-8 text-gray-800">
          Dashboard Overview
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <StateCard
            title="Total Users"
            value={totalUsers}
            icon={<Users className="text-green-600" />}
          />
          <StateCard
            title="Total Questions"
            value={totalQuestions}
            icon={<BarChart3 className="text-green-600" />}
          />
          <StateCard
            title="Total Answers"
            value={totalAnswers}
            icon={<MessageCircle className="text-green-600" />}
          />
          <StateCard
            title="Closed Questions"
            value={closedQuestions}
            icon={<Lock className="text-green-600" />}
          />
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Recent Users</h2>
          <div className="space-y-2">
            {recentUsers.length > 0 ? (
              recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-4 border rounded shadow-sm bg-white"
                >
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                  <div className="text-xs text-gray-400">
                    Joined: {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <p>No recent users found.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDash;
