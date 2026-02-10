import React from "react";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Header */}
      <h1 className="text-2xl font-bold text-center mb-6">
        Admin Dashboard
      </h1>

      {/* Admin Info */}
      <div className="bg-white p-4 rounded border mb-6 text-center">
        <p className="mb-1"><b>Name:</b> Admin</p>
        <p className="mb-1"><b>Email:</b> admin@gmail.com</p>
        <p><b>Role:</b> Admin</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded border text-center">
          <h2 className="text-xl font-semibold">12</h2>
          <p>Total Products</p>
        </div>

        <div className="bg-white p-4 rounded border text-center">
          <h2 className="text-xl font-semibold">30</h2>
          <p>Total Orders</p>
        </div>

        <div className="bg-white p-4 rounded border text-center">
          <h2 className="text-xl font-semibold">8</h2>
          <p>Total Users</p>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
