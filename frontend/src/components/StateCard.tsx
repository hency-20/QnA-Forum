import React from 'react'

const StateCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) => {
  return (
  <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
    <div className="text-4xl">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-semibold text-gray-800">{value}</h3>
    </div>
  </div>
  )
}

export default StateCard
